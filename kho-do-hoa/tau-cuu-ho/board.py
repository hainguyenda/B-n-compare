# board.py out.jpg : the rooms and props of this film on one sheet
import sys,base64,cv2,numpy as np,subprocess
from serve import *
u=server('/home/claude/train')
JS=r"""async()=>{const M=await makeTrainFilm({base:''});const v=document.createElement('canvas');v.width=2400;v.height=1560;const x=v.getContext('2d',{alpha:false});M.draw(document.createElement('canvas').getContext('2d'),M.levels[3].t+3);M.setT(3.3);
return M.test(x,`(()=>{applyState(LV[3],3.3);T=3.3;pal='day';DIST=0;HILLK=0;box(0,0,2400,1560,vert(0,1560,'#fdf3dc','#ecd6ae'));DIM=1;const cap=(s,x,y,z=26)=>{c.font='bold '+z+'px "DejaVu Sans"';c.textAlign='center';c.fillStyle='#5a2a1a';c.fillText(s,x,y+6)};cap('ZOMBIE RESCUE TRAIN · KHOANG VÀ ĐẠO CỤ VẼ MỚI',1200,44,40);
const P0=PST;const cars=[['hosp','TOA Y TẾ'],['kitch','TOA BẾP'],['store','TOA KHO'],['crane','TOA CẦN KÉO'],['map','TOA BẢN ĐỒ'],['bunk','TOA CỨU HỘ'],['sig','TOA ĐÈN TÍN HIỆU'],['cab','TOA ĐUÔI ĐỎ']];
cars.forEach(([k,n],i)=>{const X=170+(i%7)*295,Y=i<7?400:760;if(i===7)return;push(X,Y);PST={};CAR[k].back();for(const q in STN){const s=STN[q];if(s[0]!==k||s[6])continue;push(s[1],-50,0,s[3],1);THING[s[2]](q);pop()}CAR[k].front();if(k==='crane'){line(24,-196,150,-280,K,22);line(24,-196,150,-280,RD,13);dot(150,-280,16,'#4b5468',K,5);line(154,-280,154,-150,'#e0b472',5)}pop();cap(n,X,440)});
// engines
push(330,790);PST={};cart();cartPump();pop();cap('L1 · XE GOÒNG',330,830);push(760,790);L=6;pot();pop();cap('L2–9 · ĐẦU MÁY ẤM TRÀ',760,830);L=15;push(1180,790);bigCabBack();big();bigCabFront();pop();cap('L10–MAX · ĐẦU MÁY LỚN',1290,830);
push(1720,790);CAR.cab.back();CAR.cab.front();pop();cap('TOA ĐUÔI (MẤT Ở L8–9)',1720,830);push(2060,790);PST={map:{torn:2}};CAR.map.back();CAR.map.front();pop();cap('TOA HỎNG, VÁ TỚI CUỐI PHIM',2110,830);PST={};
const th=[['throttle','CẦN GA'],['shovel','XẺNG THAN'],['bed','GIƯỜNG BỆNH'],['kettle','ẤM THUỐC'],['stove','CHẢO BÁNH'],['bowl','THAU BỘT'],['chest','RƯƠNG TÁO'],['winch','TAY TỜI'],['pointer','THƯỚC CHỈ'],['globe','QUẢ ĐỊA CẦU'],['levers','CẦN ĐÈN'],['brake','VÔ LĂNG PHANH'],['flip','THÌA HẤT BÁNH']];
th.forEach(([k,n],i)=>{const X=130+(i%13)*178,Y=1040;push(X-14,Y,0,1.5);THING[k]('f1');pop();cap(n,X,1075,19)});
push(230,1100);basket(0,0,1.15);pop();cap('GIỎ CỨU HỘ',230,1300);push(420,1280);lantern2(0,0,2);pop();cap('ĐÈN BÃO',420,1300);push(560,1280,0,.8);for(const [i,k] of ['lampG','lampR'].entries()){push(i*80,0);OBJ[k][2](VAL.day);pop()}pop();cap('ĐÈN GA',590,1300);
[[0,'ZOMBIE XƯỞNG'],[1,'THỢ MỎ'],[2,'CAO KỀU'],[3,'TIỀU PHU VÁC GỖ'],[4,'BÒ TRƯỜN'],[5,'SÓC BAY']].forEach(([k,n],i)=>{const X=820+i*265;push(X,1420,0,1.55);zdraw(k,k===1?2:i,.12,'run');pop();cap(n,X,1470,22)});
cap('Vẽ bằng code, chụp thẳng từ phim. Mọi thứ là đồ chơi hoạt hình tưởng tượng.',1200,1530,24);PST=P0;DIM=0;return 1})()`),v.toDataURL('image/jpeg',.93)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js');d=pg.evaluate(JS);open(sys.argv[1],'wb').write(base64.b64decode(d.split(',')[1]));b.close()
