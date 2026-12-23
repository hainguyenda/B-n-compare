# One combined picture of all the new art.
from PIL import Image,ImageDraw,ImageFont
import json
P='/home/claude/ship/p/';W,H=2400,2560;C='#1b2740'
im=Image.new('RGB',(W,H),'#0d1424');d=ImageDraw.Draw(im)
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';R='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
f=lambda s,b=1:ImageFont.truetype(B if b else R,s)
def card(x,y,w,h,t,sub=''):
    d.rounded_rectangle((x,y,x+w,y+h),16,fill=C,outline='#2f3f60',width=3);d.text((x+22,y+h-(74 if sub else 48)),t,font=f(30),fill='#ffffff')
    if sub:d.text((x+22,y+h-36),sub,font=f(22,0),fill='#a9b6cf')
def put(n,x,y,w,h,path=None):
    a=Image.open(path or P+n+'.webp').convert('RGBA');k=min(w/a.width,h/a.height);a=a.resize((int(a.width*k),int(a.height*k)),Image.LANCZOS);X,Y=x+(w-a.width)//2,y+(h-a.height)//2;im.paste(a,(X,Y),a);return k
d.text((40,28),'Tập Tàu chiến: bộ hình mới vẽ bằng Gemini',font=f(50),fill='#ffd24a')
# king
G='/home/claude/gem/'
import cv2,numpy as np
import sys;sys.path.insert(0,G);from key import key
k=key(G+'king_full.png','g');k[1390:1440,2540:2620,3]=0;Image.fromarray(k[...,[2,1,0,3]]).save('/tmp/kingf.png')
card(40,110,1400,860,'KING OF THE DROWNED · Level 13–14','Trùm cuối: đầu bạch tuộc đội vương miện, tim lửa sau bánh lái tàu đắm');put('',60,125,1360,765,'/tmp/kingf.png')
# serpent
card(1470,110,890,860,'COILGRAVE · Level 11–12','Rắn biển: vảy xanh nứt, lòi xương sườn, gai lưng gãy')
H1=Image.open(P+'sn_head.webp').convert('RGBA');J=Image.open(P+'sn_jaw.webp').convert('RGBA');M=json.load(open(P+'gem.json'))
c=Image.new('RGBA',(900,640));j=J.rotate(24,center=(M['sn_jaw']['hinge'][0],M['sn_jaw']['hinge'][1]),expand=False,resample=Image.BICUBIC) if 0 else J
t=Image.new('RGBA',(1000,1000));t.paste(J,(500-int(M['sn_jaw']['hinge'][0]),500-int(M['sn_jaw']['hinge'][1])),J);t=t.rotate(22,center=(500,500),resample=Image.BICUBIC);hx,hy=[int(v) for v in M['sn_head']['hinge']];c.alpha_composite(t,(0,0),(500-hx-20,500-hy-20)) if 500-hx-20>=0 and 500-hy-20>=0 else None;c.alpha_composite(H1,(20,20));c=c.crop(c.getbbox());c.save('/tmp/sh.png');put('',1490,125,850,470,'/tmp/sh.png')
b=Image.open(P+'sn_body.webp').convert('RGBA');w2=Image.new('RGBA',(b.width*2,b.height));w2.paste(b,(0,0));w2.paste(b,(b.width,0));w2.crop((0,0,int(b.width*1.55),b.height)).save('/tmp/sb.png');put('',1490,620,850,250,'/tmp/sb.png')
# fortress
card(40,1000,1145,640,'PHÁO ĐÀI NỔI · Level 12–13');put('ship5',55,1010,1115,560)
card(1215,1000,1145,640,'PHÁO ĐÀI VÀNG · Level 14');put('ship6',1230,1010,1115,560)
# guns, put together on their stands
def gun(n,x,y,w,h):
    g,bb=M['g_'+n],M['b_'+n];A=Image.open(P+'g_'+n+'.webp').convert('RGBA');S=Image.open(P+'b_'+n+'.webp').convert('RGBA');z=1/ (g['k']/.44);c=Image.new('RGBA',(1400,1400));o=(600,700);c.alpha_composite(A,(int(o[0]-g['lug'][0]),int(o[1]-g['lug'][1])));c.alpha_composite(S,(int(o[0]-bb['pv'][0]),int(o[1]-bb['pv'][1])));c=c.crop(c.getbbox());c.save('/tmp/gg.png');put('',x,y,w,h,'/tmp/gg.png')
N=[('gb','Pháo đôi','Anh'),('us','Giàn rocket','Mỹ'),('tr','Súng lửa đầu rồng','Thổ Nhĩ Kỳ'),('ca','Pháo băng','Canada'),('za','Loa âm thanh','Nam Phi'),('ar','Nỏ khổng lồ','Argentina'),('ph','Súng lao móc','Philippines'),('sc','Đại bác sư tử vàng','cả 25 nước')]
for i,(n,t,s) in enumerate(N):
    x=40+(i%4)*586;y=1670+(i//4)*430;card(x,y,562,405,t,s);gun(n,x+20,y+14,522,300)
im.save('/home/claude/out/n/Hinh-moi-gop-chung.jpg',quality=90);im.resize((1200,1280),Image.LANCZOS).save('/tmp/tg.jpg',quality=88)
