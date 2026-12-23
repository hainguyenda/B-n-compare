import sys
from serve import *
u=server()
JS=r"""async()=>{
const M=await makeNoelFilm({base:''}),W=2600,H=3560,v=document.createElement('canvas');v.width=W;v.height=H;const x=v.getContext('2d');
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a0f2c');g.addColorStop(.5,'#16245a');g.addColorStop(1,'#0c1230');x.fillStyle=g;x.fillRect(0,0,W,H);
const f=document.createElement('canvas');f.width=1920;f.height=1080;const fx=f.getContext('2d');
const at=(l,t)=>M.levels[l].t+t,V=(s,X,Y,z,c='#fff',b=700,a='left')=>{x.font=b+' '+z+'px "Open Sans","Noto Sans","DejaVu Sans",sans-serif';x.fillStyle=c;x.textAlign=a;x.textBaseline='alphabetic';x.fillText(s,X,Y)},L=(s,X,Y,z,c='#ffd24a',a='left')=>{x.font=z+'px Lilita';x.fillStyle=c;x.textAlign=a;x.textBaseline='alphabetic';x.fillText(s,X,Y)};
const shot=(l,t,X,Y,w,cx=0,cy=0,cw=1920)=>{fx.setTransform(1,0,0,1,0,0);M.draw(fx,at(l,t));const ch=cw*9/16;x.save();x.beginPath();x.roundRect(X,Y,w,w*9/16,14);x.clip();x.drawImage(f,cx,cy,cw,ch,X,Y,w,w*9/16);x.restore();x.strokeStyle='#ffe3a0';x.lineWidth=4;x.beginPath();x.roundRect(X,Y,w,w*9/16,14);x.stroke()};
const art=(js)=>{x.save();M.setT(1.3);M.test(x,js);x.restore()};
L('25 COUNTRIES BUILD A CHRISTMAS FORTRESS',60,96,74,'#fff');V('Concept board · tập đặc biệt Noel · 15 level · 11 phút 33 giây · mọi nhân vật đều đội mũ Santa',62,146,30,'#ffd24a',600);
V('1. NĂM HÌNH DÁNG CĂN CỨ',60,226,38,'#ffd24a',800);
[[1,5.5,'Xưởng gỗ + xe trượt tuyết','Level 1–2'],[4,45.5,'Tường băng, đèn, lò sưởi','Level 3–5'],[8,6.9,'Xưởng nhiều tầng, băng chuyền, xe cứu hộ','Level 6–8'],[10,43,'Pháo đài Giáng sinh: cây lớn, kho quà','Level 9–11'],[15,2.95,'Phòng thủ trận cuối: tháp đôi, cổng kẹo','Level 12–15']].forEach((q,i)=>{const w=484,X=60+i*(w+14);shot(q[0],q[1],X,250,w,0,0,1920);V(q[3],X+4,560,24,'#ffd24a');V(q[2],X+4,592,20.5,'#dbe6ff',500)});
V('2. 25 QUỐC GIA, 25 VIỆC',60,672,38,'#ffd24a',800);
const JOB={us:'súng tuyết',vn:'gói quà',ca:'xe ủi tuyết',se:'lò sưởi',jp:'cắt băng',pl:'xếp tường',de:'pháo nhiệt',gb:'đèn biển',tr:'máy phát',it:'bếp',kr:'đại bác kẹo',fr:'dây chuyền',br:'lái xe cứu hộ',mx:'kéo cứu',ph:'rung chuông',au:'nỏ kẹo gậy',in:'dựng cây',eg:'gắn sao',th:'xả tuyết mái',ng:'chữa cháy',sa:'kho quà',za:'dựng tháp',co:'bẻ ghi tàu',ar:'phi công',id:'chuyến quà cuối'};
Object.keys(JOB).forEach((n,i)=>{const X=130+(i%13)*195,Y=812+Math.floor(i/13)*180;art(`ball('${n}',${X},${Y},44,${i%2?-1:1},{mood:${[0,2,3][i%3]}})`);V(JOB[n],X,Y+38,20,'#dbe6ff',600,'center')});
V('3. ZOMBIE BĂNG',60,1106,38,'#ffd24a',800);
[[0,'Thợ mỏ'],[1,'Dân làng'],[2,'Lính'],[3,'Khổng lồ'],[4,'Kẻ bò'],[5,'Trộm quà'],[6,'Dơi băng'],[9,'Kẻ đào hầm'],[7,'Người tuyết'],[8,'Tuần lộc ma']].forEach(([k,n],i)=>{const X=170+i*250;art(`push(${X},${k===6?1290:1330});zed(${k},${i},${[150,150,150,190,88,150,120,150,165,195][i]},30);pop()`);V(n,X,1374,22,'#dbe6ff',600,'center')});
V('4. BỐN BOSS',60,1460,38,'#ffd24a',800);
art("push(400,1990,0,.94);snowmaul({mouth:.6,arm:.25});pop();push(1010,1990,0,.94);hollowStag({solid:1});pop();push(1290,1984,0,.58);express();pop();push(2300,1990,0,.8);frostKing({arm:.55,hand:.45,mouth:.5});pop()");
[[390,'SNOWMAUL','level 4 · bắn tuyết là to ra, phải làm tan'],[960,'THE HOLLOW STAG','level 8 · đi xuyên tường, sợ tiếng chuông'],[1620,'THE GRAVE EXPRESS','level 11 · tàu ma, bị bẻ lái xuống hồ'],[2290,'THE FROST KING','level 13–15 · dập tắt mọi ngọn đèn']].forEach(q=>{L(q[1],q[0],2050,32,'#fff','center');V(q[2],q[0],2082,20.5,'#dbe6ff',500,'center')});
V('5. MƯỜI LĂM LEVEL: NGUYÊN NHÂN → XÂY → HẬU QUẢ',60,2170,38,'#ffd24a',800);
[[1,24.6,'1 · Mất xe trượt','Zombie cướp quà → bắn pháo hiệu S.O.S.'],[2,8.4,'2 · Cứu viện','Lò tắt → phòng sưởi → tuyết mái đổ thành dốc leo'],[3,14.4,'3 · Tường băng','Dốc leo → tường băng → thứ lớn hơn tới'],[4,16.2,'4 · Snowmaul','Tuyết làm boss to → pháo nhiệt → boss tan'],[5,23.4,'5 · Bão trắng','Không thấy gì → máy phát, đèn biển → thấy cả bầy'],[6,22.9,'6 · Nhà máy quà','Triệu lá thư → xây lên tầng → zombie lọt dây chuyền'],[7,34.5,'7 · Cứu hộ','S.O.S. → xe cứu hộ → bị bầy tuần lộc ma bám theo'],[8,27.6,'8 · Hollow Stag','Đạn xuyên qua → rung chuông → giải lời nguyền'],[9,32.6,'9 · Dựng cây','Cần hải đăng → cây khổng lồ → đánh thức Frost King'],[10,20,'10 · Cháy nhà máy','Quá nhiều đèn → hầm kho quà → dập lửa bằng tuyết'],[11,28.6,'11 · Tàu ma','Mất tháp → làm dốc bẻ lái → tàu rơi xuống hồ'],[12,25.8,'12 · Chuyến quà cuối','Lở tuyết → máy bay móc dây → cổng mở 10 giây'],[13,41,'13 · Mất điện','Mọi đèn tắt → rút về căn nhà gỗ đầu tiên'],[14,39.3,'14 · Một đốm lửa','25 ngọn nến → ngôi sao mới → đèn sáng lại'],[15,46,'15 · Frost King','Súng đóng băng → 25 nước dồn sáng → vua tan ra']].forEach((q,i)=>{const w=484,X=60+(i%5)*(w+14),Y=2196+Math.floor(i/5)*372;shot(q[0],q[1],X,Y,w);V(q[2],X+4,Y+306,23,'#ffd24a');V(q[3],X+4,Y+334,17.6,'#dbe6ff',500)});
V('6. MÀU',60,3400,38,'#ffd24a',800);['#0a0f2c','#1f4a8a','#3dffb0','#b06bff','#ec2430','#ffffff','#2f9460','#ffd24a','#9fdcf8','#ff9a35'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.roundRect(60+i*128,3424,112,76,12);x.fill();x.strokeStyle='#ffffff66';x.lineWidth=2;x.stroke()});
V('Đêm Bắc Cực xanh lạnh bên ngoài, vàng ấm bên trong. Đỏ trắng chỉ dành cho mũ và kẹo gậy để mắt tìm thấy nhân vật.',1370,3454,20.5,'#dbe6ff',500);V('Đèn là “máu” của căn cứ: đèn tắt là đang thua, đèn sáng lại là thắng.',1370,3488,20.5,'#ffd24a',700);
return v.toDataURL('image/webp',.9)}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    d=pg.evaluate(JS);open('/home/claude/kho/src/noel/concept-board.webp','wb').write(base64.b64decode(d.split(',')[1]));b.close()
