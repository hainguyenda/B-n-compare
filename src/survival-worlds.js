(()=>{
'use strict';
const seasons=Object.freeze([
 {id:1,name:'Mùa 1 · Thủ thành'},
 {id:2,name:'Mùa 2 · Tuyến phòng thủ'}
]);
const worlds=Object.freeze([
 {id:'sea',season:1,tag:'01 · BIỂN',name:'Sea King',link:'survival.html?episode=71',short:'Biển · Vua Biển',detail:'Giữ căn cứ qua các đợt zombie trên bờ, trên không và dưới biển.',badge:'TẬP 71',art:'sea'},
 {id:'outpost17',season:2,tag:'TẬP 01 · TIỀN ĐỒN',name:'Outpost 17 · V4',link:'lantern-delta/',short:'Outpost 17 · V4',detail:'30 quốc gia xây 15 công trình trên cùng một bản đồ, giữ bốn cổng và bảo vệ chuyến tàu sơ tán.',badge:'19:47 · 15 MÀN · 5 BOSS',art:'sea',cover:'lantern-delta/cover.webp?v=40'},
 {id:'city',season:2,tag:'THÀNH PHỐ',name:'City Blackout',link:'survival-city.html',short:'Thành phố mất điện',detail:'Sửa ga trên cao, mở tuyến và đưa cả đội lên chuyến tàu cuối.',badge:'MẪU 44 GIÂY',art:'city'},
 {id:'desert',season:2,tag:'SA MẠC',name:'The Last Water Run',link:'survival-desert.html',short:'Sa mạc · Chuyến nước cuối',detail:'Đưa đủ ba bồn nước qua bão cát và cầu gãy tới trạm Oasis.',badge:'MẪU 34 GIÂY',art:'desert'},
 {id:'snow',season:2,tag:'NÚI TUYẾT',name:'The Road to Snow Haven',link:'survival-snow.html',short:'Núi tuyết · Cứu hộ',detail:'Kéo hai bạn bị kẹt lên cáng và đưa cả sáu về trạm sưởi.',badge:'MẪU 36 GIÂY',art:'snow'},
 {id:'plane',season:1,tag:'02 · BẦU TRỜI',name:'Zombie Plane',link:'survival-plane.html',short:'Máy bay',detail:'Cùng 25 nước nâng cấp máy bay qua 14 đợt tấn công, từ cánh quạt đến pháo đài bay.',badge:'14:20',art:'plane'},
 {id:'bunker',season:1,tag:'03 · DƯỚI ĐẤT',name:'Bunker · Part 1',link:'survival-bunker.html',short:'Hầm ngầm · Part 1',detail:'25 nước đào một căn hầm 4 tầng, chạy lên chạy xuống giữ nó qua 12 cấp và 4 boss.',badge:'11:35',art:'bunker',cover:'bunker-cover.webp?v=1'},
 {id:'bunker2',season:1,tag:'03 · DƯỚI ĐẤT',name:'Bunker · Part 2',link:'survival-bunker-part2.html',short:'Hầm ngầm · Part 2',detail:'25 nước giữ hai đường hầm, tiếp đạn và lắp pháo điện từ để chặn đợt tấn công ở cấp 15.',badge:'10:57',art:'bunker',cover:'bunker/part2-cover.webp'},
 {id:'moon',season:1,tag:'05 · VŨ TRỤ',name:'Moon Fortress',link:'survival-moon.html',short:'Mặt Trăng',detail:'25 quốc gia xây một pháo đài từ một lô cốt: tường, tháp súng, hầm ngầm, rồi nhấc cả pháo đài bay lên đánh mặt trăng.',badge:'12:15',art:'moon',cover:'moon/cover.webp?v=2'},
 {id:'ship',season:1,tag:'06 · MẶT BIỂN',name:'The Warship',link:'survival-ship.html',short:'Tàu chiến',detail:'25 nước đóng 6 đời tàu, mất 5 con cho cá mập, tàu ma, rắn biển và vua thuỷ quái, rồi dồn sức vào phát đại bác cuối.',badge:'12:40',art:'sea',cover:'ship/cover.webp'},
 {id:'noel',season:1,tag:'ĐẶC BIỆT · GIÁNG SINH',name:'Christmas Fortress',link:'survival-noel.html',short:'Noel',detail:'25 nước xây pháo đài Giáng sinh ở Bắc Cực, mất hết đèn vì Frost King, rồi thắp lại bằng 25 ngọn nến.',badge:'11:33',art:'snow',cover:'noel/cover.webp'},
 {id:'tower',season:1,tag:'07 · TRÊN CAO',name:'Zombie Watchtower',link:'survival-tower.html',short:'Chòi canh',detail:'Một chòi tre của Việt Nam lớn thành ba tháp nối cầu treo, 25 nước giữ ngọn đèn cuối cùng trước tháp ma The Hollow Tower.',badge:'11:29',art:'plane',cover:'tower/cover.webp'},
 {id:'volcano',season:1,tag:'08 · NÚI LỬA',name:'Volcano Fortress',link:'survival-volcano.html',short:'Núi lửa',detail:'Một bếp mì trên miệng núi lửa thành pháo đài sáu chân giữa hồ nham thạch, 25 nước tạo mưa để hạ The Lava King.',badge:'11:08',art:'desert',cover:'volcano/cover.webp'},
 {id:'submarine',season:1,tag:'09 · DƯỚI NƯỚC',name:'Zombie Submarine',link:'survival-submarine.html',short:'Tàu ngầm',detail:'Một lon thiếc của Úc lớn thành tàu ngầm bốn tầng, 25 nước tắt hẳn một căn phòng để thoát khỏi bụng cá voi xương Moby Dread.',badge:'11:27',art:'sea',cover:'submarine/cover.webp'},
 {id:'dam',season:1,tag:'10 · THUNG LŨNG',name:'Zombie Dam',link:'survival-dam.html',short:'Đập nước',detail:'Một chòi câu của Ai Cập lớn thành con đập hai tầng. Nước dâng tới cửa trên, 25 nước cứu lá cờ cuối cùng rồi thả chìm tầng dưới.',badge:'11:39',art:'sea',cover:'dam/cover.webp'},
 {id:'station',season:1,tag:'11 · QUỸ ĐẠO',name:'The Station With One Airlock',link:'survival-station.html',short:'Trạm vũ trụ',detail:'Một chiếc lon tròn của Canada lớn thành bánh xe khoang giữa quỹ đạo, chỉ có một cửa airlock. 25 nước tắt hết đèn để cứu bốn bạn hết oxy.',badge:'13:12',art:'moon',cover:'station/cover.webp'},
 {id:'train',season:1,tag:'12 · ĐƯỜNG RAY',name:'Zombie Rescue Train',link:'survival-train.html',short:'Tàu cứu hộ',detail:'Một xe goòng nhỏ của Canada lớn thành đầu máy kéo bảy toa qua rừng phong. 25 nước nối tay cứu bạn khi tàu đứt đôi, rồi dụ đoàn tàu ma The Midnight Limited khỏi đường ray.',badge:'12:26',art:'desert',cover:'train/cover.webp'},
 {id:'newyear',season:1,tag:'ĐẶC BIỆT · GIAO THỪA',name:'New Year Fortress',link:'survival-newyear.html',short:'Năm Mới',detail:'Chiếc đồng hồ đường phố bé xíu hoá ra là chóp của một toà tháp chôn dưới quảng trường. 25 nước dựng lại từng tầng trước nửa đêm, rồi dỗ Old 2026 chịu buông kim đồng hồ.',badge:'13:04',art:'moon',cover:'newyear/cover.webp'},
 {id:'mine',season:1,tag:'LÒNG ĐẤT · 7 TẦNG',name:'Deep Mine Fortress',link:'survival-mine.html',short:'Hầm mỏ',detail:'Một chiếc bồn tắm gắn bánh xe lớn dần thành pháo đài bảy tầng dưới lòng đất. 25 nước đào xuống từng tầng, mỗi tầng một cánh cửa riêng, rồi lỡ đánh thức thứ đã đào cái hố đầu tiên.',badge:'12:42',art:'desert',cover:'mine/cover.webp?v=3'},
 {id:'lola',season:1,tag:'BẢN THỬ M1 · CHỜ DUYỆT',name:'Zombie Tank',link:'survival-lola.html',short:'Xe tăng',detail:'Chiếc xe bánh xích cũ tên LOLA suýt bị nghiền làm phế liệu, rồi lớn dần thành pháo đài di động của 25 nước. Mới có ba cảnh: Level 1, Level 8, Level MAX.',badge:'0:25',art:'desert',cover:'lola/cover.webp?v=1'}
]);
window.SURVIVAL_WORLDS=worlds;
const nav=document.querySelector('[data-world-nav]');
if(nav){
 // Every button opens its film inside the one studio page (survival-hub.js), not a page of its own.
 const hub=nav.dataset.worldNav==='all'?'':'survival-worlds.html',selected=nav.dataset.worldNav;
 const link=(id,text)=>{
  const a=document.createElement('a');a.textContent=text;a.dataset.id=id;a.href=hub+(id==='all'?'#':'#'+id);
  if(id===selected)a.setAttribute('aria-current','page');
  return a;
 };
 nav.replaceChildren(link('all','Tất cả thế giới'),...seasons.map(s=>{
  const group=document.createElement('div'),label=document.createElement('span');
  group.className='survival-season';
  group.setAttribute('role','group');group.setAttribute('aria-label',s.name);
  label.className='survival-worlds__label';label.textContent=s.name;
  group.append(label,...worlds.filter(w=>w.season===s.id).map(w=>link(w.id,w.short)));
  if(s.id===2)group.append(link('episode','Chỉnh tập'));
  return group;
 }));
}
const grid=document.querySelector('#survivalWorldGrid');
if(!grid)return;
const art={
 snow:'<svg viewBox="0 0 420 240" aria-hidden="true"><circle cx="342" cy="55" r="40" fill="#d1f4f7"/><path fill="#52718e" d="M0 175L85 36l70 121L226 53l100 113 57-92 37 76v90H0z"/><path fill="#cfe9f0" d="M85 36l32 58-20-8-12 7-9-13-29 14zM226 53l39 45-21-11-18 13-14-11-19 17z"/><path fill="#a6c7d9" d="M0 165q119-24 216 20t204-18v73H0z"/><path fill="#3a6679" d="M25 177l29-61 31 61zm45 17l30-71 31 71z"/><path fill="#3f5a75" stroke="#21344f" stroke-width="5" d="M255 135h119v75H255z"/><path fill="#d5edf3" stroke="#263857" stroke-width="5" d="M238 138l74-55 76 55z"/><rect x="273" y="151" width="24" height="25" rx="3" fill="#ffcb85"/><rect x="324" y="160" width="25" height="50" rx="4" fill="#ffbe87"/><path stroke="#d6f6f2" stroke-width="3" d="M18 204q120 22 234-5"/></svg>',
 sea:'<svg viewBox="0 0 420 240" aria-hidden="true"><path fill="#263f6c" d="M0 132h420v108H0z"/><circle cx="311" cy="70" r="43" fill="#fec679"/><path fill="#35486b" d="M0 79h62v53H0zm68 24h40v29H68zm228-2h55v31h-55zm58-36h42v67h-42z"/><path fill="#213659" stroke="#10233f" stroke-width="7" d="M136 135V82h159v53z"/><path fill="#314869" stroke="#122742" stroke-width="6" d="M164 84V56h98v28m-59-29V29h29v26"/><path stroke="#8bf3d9" stroke-width="7" d="M154 103h22m16 0h22m17 0h22m8 0h18"/><path d="M0 139Q45 124 92 139t91 0t91 0t91 0t91 0" fill="none" stroke="#75eeef" stroke-width="4"/><path fill="#195e69" stroke="#0d263b" stroke-width="5" d="M246 198q34-57 91-10l22-12v39l-22-12q-55 45-91-5z"/><circle cx="274" cy="191" r="8" fill="#f4c275"/><circle cx="272" cy="190" r="4" fill="#11233b"/><path d="M0 231h420" stroke="#18364f" stroke-width="15"/></svg>',
 city:'<svg viewBox="0 0 420 240" aria-hidden="true"><circle cx="322" cy="58" r="49" fill="#e0a1aa"/><path fill="#473d68" d="M0 121h42v-30h41v24h45V78h39v56h49V103h44v21h49V92h37v28h45V82h29v158H0z"/><path stroke="#101a34" stroke-width="24" d="M0 182h420"/><path stroke="#b49d8f" stroke-width="4" stroke-dasharray="17 9" d="M0 181h420"/><path stroke="#536988" stroke-width="8" d="M51 154V85h90m-46 71V94m40 64V93"/><path stroke="#6cffe0" stroke-width="5" d="M55 86h80"/><rect x="166" y="105" width="195" height="61" rx="13" fill="#397983" stroke="#0f253d" stroke-width="9"/><path stroke="#dc996d" stroke-width="8" d="M171 148h187"/><path stroke="#7ee4c7" stroke-width="19" stroke-dasharray="30 14" d="M183 126h163"/><circle cx="194" cy="164" r="12" fill="#182640"/><circle cx="327" cy="164" r="12" fill="#182640"/><path stroke="#99b5c3" stroke-width="5" d="M66 190l55 49m-6-49-49 49m243-50 55 49m-6-49-49 49"/></svg>',
 desert:'<svg viewBox="0 0 420 240" aria-hidden="true"><circle cx="324" cy="62" r="49" fill="#ffe39a"/><path fill="#b65f54" d="M0 160V75l77 7 44 87 34 17 43-74 54 6 58 66 68-79 42 20v115H0z"/><path fill="#e6a96b" d="M0 149q96-30 190 27t230-15v79H0z"/><path fill="#92554b" d="M0 187q104-23 239 12t181-14v55H0z"/><path d="M109 193h65l24-57h88l31 37h20v35H112z" stroke="#492e37" stroke-width="7" fill="#4c887e"/><path stroke="#c1dfc9" stroke-width="5" d="M200 163l12-21h56l15 21"/><circle cx="152" cy="209" r="19" fill="#382834"/><circle cx="291" cy="209" r="19" fill="#382834"/><path stroke="#b2e1d9" stroke-width="4" d="M145 209h14m125 0h14"/><path stroke="#83ecde" stroke-width="11" stroke-linecap="round" stroke-dasharray="18 9" d="M107 145h66"/></svg>'
};
seasons.forEach(s=>{
 const part=document.createElement('section'),title=document.createElement('h2'),cards=document.createElement('div');
 if(s.id===2)part.id='mua-2';part.className='season'+(s.later?' season--later':'');title.className='season-title';title.textContent=s.name;cards.className='grid';
 part.append(title,cards);grid.append(part);
 worlds.filter(w=>w.season===s.id).forEach(w=>{
 const a=document.createElement('a');a.className='world-card world-'+w.art;a.href='#'+w.id;
 const cover=document.createElement('div');cover.className='cover';if(w.id==='plane'||w.cover){
   const img=document.createElement('img');
   img.alt='';img.src=w.cover||'plane-cover.webp?v=season1';img.style.cssText='display:block;width:100%;aspect-ratio:7/4;object-fit:cover';
   cover.append(img);
 }else cover.innerHTML=art[w.art];
 a.append(cover);
 const body=document.createElement('div');body.className='world-body';
 function child(tag,cls,value){const n=document.createElement(tag);n.className=cls;n.textContent=value;body.append(n)}
 child('p','world-code',w.tag);child('h3','world-name',w.name);child('p','world-detail',w.detail);child('span','world-badge',w.badge);
 a.append(body);cards.append(a);
 });
});
})();
