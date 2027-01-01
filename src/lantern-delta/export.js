// Isolated copy for Lantern Delta based on the safe exporter proven on branch sua-xuat-video (54e6ddb), kept here so no other episode changes.
window.renderSurvival=async function({parallel,cv,draw,track,FPS,N,prog,chk,vol:volume,sink,rescue}){
const W=cv.width,H=cv.height;
let ph0,venc,aenc,pool,lost=false;
// While a film is being made the computer must not sleep and the browser must not freeze this tab in the background.
let awake=null,over=false,freeLock=()=>{};
const stayAwake=async()=>{try{if(!over&&document.visibilityState==='visible'){const w=await navigator.wakeLock?.request('screen');if(over)w?.release();else awake=w}}catch(e){}};
stayAwake();document.addEventListener('visibilitychange',stayAwake);
navigator.locks?.request('xuat-phim-'+Math.random(),()=>new Promise(r=>{freeLock=r;if(over)r()})).catch(()=>{});
const onLost=()=>{lost=true};cv.addEventListener?.('contextlost',onLost);
let streamChain=Promise.resolve(),streamError=null;
// ===================== MP4 writer (same as main page) =====================
const cat = parts => { let n = 0; parts.forEach(p => n += p.length); const o = new Uint8Array(n); let k = 0; parts.forEach(p => { o.set(p, k); k += p.length; }); return o; };
const be = (bytes, ...v) => { const o = new Uint8Array(v.length * bytes), d = new DataView(o.buffer); v.forEach((x, i) => bytes === 4 ? d.setUint32(i * 4, x >>> 0) : d.setUint16(i * 2, x)); return o; };
const u32 = (...v) => be(4, ...v), u16 = (...v) => be(2, ...v), zeros = n => new Uint8Array(n);
const str = s => Uint8Array.from([...s].map(c => c.charCodeAt(0)));
const box = (type, ...p) => { const body = cat(p); return cat([u32(body.length + 8), str(type), body]); };
const fbox = (type, ver, flags, ...p) => box(type, u32((ver << 24) | flags), ...p);
const list32 = arr => { const o = new Uint8Array(arr.length * 4), d = new DataView(o.buffer); for (let i = 0; i < arr.length; i++) d.setUint32(i * 4, arr[i]); return o; };
const dsc = (tag, ...p) => { const b = cat(p); return cat([Uint8Array.of(tag, b.length), b]); };
const toU8 = b => b instanceof ArrayBuffer ? new Uint8Array(b.slice(0)) : new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const MATRIX = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);
function runs(deltas) { const o = []; deltas.forEach(d => { if (o.length && o[o.length - 1][1] === d) o[o.length - 1][0]++; else o.push([1, d]); }); return o; }
function trak(id, kind, w, h, timescale, durTicks, durMs, entry, deltas, sizes, offsets, keys) {
  const v = kind === "vide", rn = runs(deltas), stts = fbox("stts", 0, 0, u32(rn.length), ...rn.map(r => u32(r[0], r[1])));
  const stbl = box("stbl", fbox("stsd", 0, 0, u32(1), entry), stts, fbox("stsc", 0, 0, u32(1, 1, 1, 1)), fbox("stsz", 0, 0, u32(0, sizes.length), list32(sizes)), fbox("stco", 0, 0, u32(offsets.length), list32(offsets)),
    ...(keys ? [fbox("stss", 0, 0, u32(keys.length), list32(keys))] : []));
  return box("trak",
    fbox("tkhd", 0, 3, u32(0, 0, id, 0, durMs), zeros(8), u16(0, 0, v ? 0 : 0x100, 0), MATRIX, u32(v ? w * 65536 : 0, v ? h * 65536 : 0)),
    box("mdia", fbox("mdhd", 0, 0, u32(0, 0, timescale, durTicks), u16(0x55c4, 0)),
      fbox("hdlr", 0, 0, u32(0), str(kind), zeros(12), str(v ? "Video\0" : "Sound\0")),
      box("minf", v ? fbox("vmhd", 0, 1, u16(0, 0, 0, 0)) : fbox("smhd", 0, 0, u16(0, 0)), box("dinf", fbox("dref", 0, 0, u32(1), fbox("url ", 0, 1))), stbl)));
}
// Audio is ready before video. Keep the original interleaving order, but
// seal small runs as immutable Blob parts so JS needn't hold an entire film.
const fileType=()=>box("ftyp",str("isom"),u32(512),str("isom"),str("iso2"),str("avc1"),str("mp41"));
function streamWrite(data){
 streamChain=streamChain.then(async()=>{if(!streamError){try{await sink.write(data)}catch(e){streamError=e}}});
}
async function drain(){if(!sink)return;await streamChain;if(streamError)throw streamError}
function mediaWriter(A,FPS){
 const parts=[],vo=[],ao=[],video=[]
 let pending=[],bytes=0,offset=0,aTicks=0,index=0
 function seal(){
  if(bytes){const b=new Blob(pending);if(sink)streamWrite(b);else parts.push(b)}
  pending=[];bytes=0
 }
 function add(data,offsets){
  offsets.push(offset);offset+=data.length
  pending.push(data);bytes+=data.length
  if(bytes>=4*1024*1024)seal()
 }
 function audioBefore(time){
  while(A&&index<A.chunks.length&&aTicks/A.timescale<time){
   const sample=A.chunks[index++]
   add(sample.d,ao);aTicks+=sample.n
  }
 }
 return {
  video,
  // i: which film frame this is. A graphics card may skip one; the frame before it then simply stays longer.
  append(d,key,i){
   audioBefore(i/FPS)
   add(d,vo);video.push({size:d.length,key,i})
  },
  finish(){
   audioBefore(Infinity);seal()
   return {parts,vo,ao,aTicks,total:offset}
  }
 }
}
async function muxMp4(V,A,media) {
  const FT = 1000, n = V.n, vDur = n * FT, vMs = Math.round(n / V.fps * 1000);
  const {parts,aTicks,total}=media
  const ftyp = fileType();
  if(total+ftyp.length+8>=0xffffffff)throw new Error("File vượt giới hạn MP4. Hãy giảm độ phân giải hoặc chia phần.");
  const aMs = A ? Math.round(aTicks / A.timescale * 1000) : 0;
  const mk = base => {
    const vo=media.vo.map(i=>i+base),ao=media.ao.map(i=>i+base)
    const vEntry = box("avc1", zeros(6), u16(1), zeros(16), u16(V.w, V.h), u32(0x00480000, 0x00480000, 0), u16(1), zeros(32), u16(0x18, 0xffff), box("avcC", V.desc));
    const keys = []; V.chunks.forEach((c, i) => { if (c.key) keys.push(i + 1); });
    const traks = [trak(1, "vide", V.w, V.h, V.fps * FT, vDur, vMs, vEntry, V.chunks.map((c, i) => ((V.chunks[i + 1]?.i ?? n) - c.i) * FT), V.chunks.map(c => c.size), vo, keys)];
    if (A) {
      const ext = A.kind === "aac" ? fbox("esds", 0, 0, dsc(3, u16(1), Uint8Array.of(0), dsc(4, Uint8Array.of(0x40, 0x15), zeros(3), u32(192000, 192000), dsc(5, A.desc)), dsc(6, Uint8Array.of(2)))) : box("dOps", Uint8Array.of(0, A.ch), u16(A.preSkip), u32(A.sr), u16(0), Uint8Array.of(0));
      const aEntry = box(A.kind === "aac" ? "mp4a" : "Opus", zeros(6), u16(1), zeros(8), u16(A.ch, 16, 0, 0), u32(A.timescale * 65536), ext);
      traks.push(trak(2, "soun", 0, 0, A.timescale, aTicks, aMs, aEntry, A.chunks.map(c => c.n), A.chunks.map(c => c.d.length), ao, null));
    }
    return box("moov", fbox("mvhd", 0, 0, u32(0, 0, 1000, Math.max(vMs, aMs), 0x10000), u16(0x100, 0), zeros(8), MATRIX, zeros(24), u32(A ? 3 : 2)), ...traks);
  };
  if(sink){
    await drain();chk();
    const end=ftyp.length+8+total;
    await sink.write({type:"write",position:ftyp.length,data:u32(total+8)});
    const moov=mk(ftyp.length+8);await sink.write({type:"write",position:end,data:moov});
    return {size:end+moov.byteLength};
  }
  const moovSize = mk(0).length;
  const moov = mk(ftyp.length + moovSize + 8);
  return new Blob([ftyp, moov, u32(total + 8), str("mdat"), ...parts], { type: "video/mp4" });
}

// ===================== export (WebCodecs) =====================
const yieldNow = () => new Promise(r => { const mc = new MessageChannel(); mc.port1.onmessage = () => {mc.port1.close();mc.port2.close();r()}; mc.port2.postMessage(0); });
try {
    let A = null, warn = "";
    if (track) {
      let pick = null;
      for (const [kind, codec] of [["aac", "mp4a.40.2"], ["opus", "opus"]]) { try { const c = { codec, sampleRate: track.sampleRate, numberOfChannels: 2, bitrate: 192000 }; if ((await AudioEncoder.isConfigSupported(c)).supported) { pick = { kind, c }; break; } } catch (e) {} }
      if (!pick) throw Error("Không có bộ mã hoá âm thanh. Dùng Chrome hoặc Edge mới.");
      else {
        const ach = [], out = { kind: pick.kind, ch: 2, sr: track.sampleRate, timescale: pick.kind === "aac" ? track.sampleRate : 48000, preSkip: 312, desc: null, chunks: ach };
        let aerr = null;
        aenc = new AudioEncoder({ output: (ch, meta) => {
          const d = new Uint8Array(ch.byteLength); ch.copyTo(d);
          const nn = ch.duration ? Math.round(ch.duration * out.timescale / 1e6) : 1024; ach.push({ d, n: nn });
          if (meta && meta.decoderConfig && meta.decoderConfig.description && !out.desc) {
            out.desc = toU8(meta.decoderConfig.description);
            if (pick.kind === "opus" && out.desc.length >= 12 && String.fromCharCode(...out.desc.slice(0, 8)) === "OpusHead") out.preSkip = out.desc[10] | (out.desc[11] << 8);
          }
        }, error: e => { aerr = e; } });
        aenc.configure(pick.c);
        const vol = volume / 100, Lc = track.read?null:track.getChannelData(0), Rc = track.read?null:track.getChannelData(1), BL = 8192, nS = track.length;
        for (let off = 0; off < nS; off += BL) {
          chk(); if (aerr) throw aerr;
          const len = Math.min(BL, nS - off), data = new Float32Array(len * 2);
          if(track.read)track.read(off,len,data,vol);else for (let i = 0; i < len; i++) { data[i] = Lc[off + i] * vol; data[len + i] = Rc[off + i] * vol; }
          const ad = new AudioData({ format: "f32-planar", sampleRate: track.sampleRate, numberOfFrames: len, numberOfChannels: 2, timestamp: Math.round(off / track.sampleRate * 1e6), data });
          aenc.encode(ad); ad.close();
          if (aenc.encodeQueueSize > 12) await yieldNow();
          if ((off / BL) % 40 === 0) { prog(.05 * off / nS, "Đang xử lý âm thanh"); await yieldNow(); }
        }
        await aenc.flush(); aenc.close(); aenc = null; if (aerr) throw aerr;
        if (!out.desc && pick.kind === "aac") out.desc = Uint8Array.of(0x12, 0x10);
        A = out; track.release?.(); // the raw sound is no longer needed while the pictures are drawn
      }
    }
    const choose=async preferences=>{
    for (const preference of preferences) {
    for (const codec of ["avc1.64002a", "avc1.4d002a", "avc1.42002a"]) { const c = { hardwareAcceleration:preference, codec, width: W, height: H, bitrate: W*H>1e6?14e6:7e6, latencyMode:"realtime", framerate: FPS, avc: { format: "avc" } }; try { if ((await VideoEncoder.isConfigSupported(c)).supported) return c } catch (e) {} }
    }
    return null
    };
    const vp=await choose(["prefer-hardware","no-preference"]);
    if (!vp) throw new Error("Trình duyệt không mã hoá được video H.264. Hãy dùng Chrome hoặc Edge bản mới.");
    if(sink){
      const ftyp=fileType();await sink.write(ftyp);await sink.write(cat([u32(0),str("mdat")]));
    }
    const media=mediaWriter(A,FPS),vch=media.video; let vdesc = null, verr = null, inband = null, safe = false;
    // The parameter sets of a second encoder travel inside its own key frames.
    const units=q=>{const o=[];let k=6;for(let g=0;g<2;g++){let n=q[k-1]&(g?255:31);while(n-->0){const z=(q[k]<<8)|q[k+1];o.push(u32(z),q.slice(k+2,k+2+z));k+=2+z}k++}return cat(o)};
    const open=conf=>{
      verr=null;
      const e = new VideoEncoder({ output: (ch, meta) => {
        if(venc!==e)return;
        let d = new Uint8Array(ch.byteLength); ch.copyTo(d);
        const info=meta?.decoderConfig?.description;
        if(info){const q=toU8(info);if(!vdesc)vdesc=q;else if(safe)inband=units(q)}
        if(inband&&ch.type==="key")d=cat([inband,d]);
        media.append(d,ch.type==="key",Math.round(ch.timestamp*FPS/1e6));
      }, error: x => { if(venc===e)verr = x; } });
      venc=e;e.configure(conf);
    };
    // The graphics card gave up: go on from the last good frame, drawn and encoded by the processor.
    const goSafe=async e=>{
      if(safe)throw e;
      const conf=await choose(["prefer-software","no-preference"]);if(!conf)throw e;
      if(venc&&venc.state!=="closed")try{venc.close()}catch(x){}
      venc=null;safe=true;pool?.close();pool=null;
      prog(.05+.92*vch.length/N,"Card đồ hoạ bị lỗi, đang chuyển sang chế độ an toàn");
      await new Promise(r=>setTimeout(r,300));chk();
      if(rescue)({cv,draw}=await rescue());
      else if(lost||cv.getContext("2d")?.isContextLost?.())throw new Error("Card đồ hoạ vừa khởi động lại nên mất hình. Tải lại trang rồi xuất lại.");
      open(conf);return (vch.at(-1)?.i??-1)+1;
    };
    open(vp);
    if(parallel)pool=await parallelFrames(parallel,FPS,N,W,H,chk)
    ph0 = performance.now();
    let i=0,first=0;
    for(;;)try{
    for (; i < N; i++) {
      chk(); if (verr) throw verr;
      if(lost&&!safe&&rescue)throw new DOMException("Mất card đồ hoạ","EncodingError");
      let vf=pool?.active?await pool.take(i):null
      if(!vf){
        draw(i / FPS)
        vf=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)})
      }
      try{
       chk()
       if(pool?.active&&i%Math.ceil(FPS/2)===0)cv.getContext('2d').drawImage(vf,0,0)
       venc.encode(vf,{keyFrame:i===first||i%(FPS*2)===0})}finally{vf.close()}
      const since=performance.now(),queued=venc.encodeQueueSize;
      while (venc.encodeQueueSize > 10) {
        if(venc.encodeQueueSize>=queued&&performance.now()-since>30000)throw new DOMException('Bộ mã hóa đứng','EncodingError');
        await new Promise(resolve=>{
          const resume=()=>{clearTimeout(timer);venc.removeEventListener('dequeue',resume);resolve()}
          const timer=setTimeout(resume,40)
          venc.addEventListener('dequeue',resume,{once:true})
        })
        chk(); if (verr) throw verr
      }
      if (!i||performance.now()-ph0>100) { ph0=performance.now();await drain();prog(.05 + .92 * i / N, safe?"Dựng chế độ an toàn":pool?.active?"Dựng song song · "+parallel.count+" luồng":"Dựng tuần tự", i / N); await yieldNow(); }
    }
    let late;
    try{await Promise.race([venc.flush(),new Promise((_,no)=>late=setTimeout(()=>no(new DOMException('Bộ mã hóa đứng','EncodingError')),60000))])}finally{clearTimeout(late)}
    if (verr) throw verr;
    break
    }catch(e){
      if(safe||e===streamError||!(verr||e instanceof DOMException))throw verr||e;
      first=i=await goSafe(verr||e);
    }
    pool?.close();
    venc.close(); venc = null;
    const skipped=N-vch.length;
    if(skipped>0)throw new Error("Bộ mã hóa bỏ quá nhiều khung hình. Vui lòng đóng bớt ứng dụng và thử lại.");
    if(skipped>0)warn+=" (card đồ hoạ bỏ "+skipped+" trên "+N+" khung hình)";
    if (!vdesc) throw new Error("Không lấy được thông tin mã hoá video.");
    prog(.98, "Đang đóng gói file"); await yieldNow();
    const out = await muxMp4({ w: W, h: H, fps: FPS, desc: vdesc, chunks: vch, n: N }, A, media.finish());
chk();return sink?{size:out.size,warn}:{blob:out,warn}
} finally {over=true;freeLock();awake?.release().catch(()=>{});document.removeEventListener('visibilitychange',stayAwake);cv.removeEventListener?.('contextlost',onLost);pool?.close();for(const e of [aenc,venc])if(e&&e.state!=='closed')e.close();if(sink)await streamChain}
};
// Only a small window of frames may run ahead of the single ordered encoder.
async function parallelFrames(opts,FPS,N,width,height,chk){
 const workers=[],frames=new Map(),images={}
 let wake=null,closed=false,failed=false,cursor=0,next=0
 const size=width>1280?3:5,limit=opts.count*size
 function close(){
  closed=true
  for(const w of workers)w.terminate()
  for(const f of frames.values())f.close()
  frames.clear()
  wake?.()
 }
 function fail(reason){
  if(!closed)console.warn('Xuất tuần tự:',reason)
  failed=true;close()
 }
 function pump(){
  for(const w of workers){
   if(!w.free||next>=N||next>=cursor+limit)continue
   const from=next
   next=Math.min(N,next+size,cursor+limit)
   w.free=false;w.last=next-1
   w.postMessage({from,to:next})
  }
 }
 async function take(i){
  const deadline=performance.now()+12000
  while(!failed&&!frames.has(i)){
   chk()
   if(performance.now()>deadline){fail('timeout');break}
   await new Promise(resolve=>{
    const timer=setTimeout(resolve,150)
    wake=()=>{clearTimeout(timer);resolve()}
   })
   wake=null
  }
  if(failed)return null
  const f=frames.get(i);frames.delete(i);cursor=i+1;pump()
  return f
 }
 try{
  for(const [id,image] of opts.images)images[id]=await createImageBitmap(image)
  for(let j=0;j<opts.count;j++){
   const w=new Worker('survival.js?v=5.0')
   workers.push(w)
   w.onerror=e=>{e.preventDefault();fail(e.message)}
   w.onmessageerror=()=>fail('message')
   w.onmessage=({data})=>{
    if(closed){data.frame?.close();return}
    if(data.error){fail(data.error);return}
    if(data.frame)frames.set(data.i,data.frame)
    if(data.ready||data.i===w.last){w.free=true;pump()}
    if(data.i===cursor)wake?.()
   }
   w.postMessage({...opts.init,FPS,width,height,images})
  }
  return {take,close,get active(){return !failed}}
 }catch(e){fail(e);return null}
 finally{for(const image of Object.values(images))image.close()}
}
