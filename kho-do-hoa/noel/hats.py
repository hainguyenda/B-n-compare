from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeNoelFilm({base:''}),v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d');M.draw(x,1);
    window.R={who:{},miss:{},kinds:{}};window.D={hat:0,stack:0};
    M.test(x,`(()=>{const h=hat;hat=function(){D.hat++;return h.apply(this,arguments)};
      const wrap=(f,name)=>function(){const a=D.hat,r=f.apply(this,arguments);const k=name==='ball'?'ball '+arguments[0]:name==='zed'?'zed '+arguments[0]:name;const g=D.hat-a;R.who[k]=(R.who[k]||0)+1;if(g<1)R.miss[k]=(R.miss[k]||0)+1;return r};
      ball=wrap(ball,'ball');zed=wrap(zed,'zed');snowmaul=wrap(snowmaul,'snowmaul');hollowStag=wrap(hollowStag,'hollowStag');express=wrap(express,'express');frostKing=wrap(frostKing,'frostKing');stag=wrap(stag,'stag');snowman=wrap(snowman,'snowman');snowmanSmall=wrap(snowmanSmall,'snowmanSmall')})()`);
    let n=0;for(let t=.3;t<693;t+=1.03){M.draw(x,t);n++}
    return JSON.stringify([n,R.who,'THIEU MU:',R.miss])}"""));b.close()
