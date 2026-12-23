# Stills of the Moon episode: python3 mrun.py '[t,...]' out.jpg [cols] [w]   (full frames: one per file with cols=0)
import http.server,threading,functools,base64,json,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def handle(s):
        try:super().handle()
        except ConnectionError:pass
def server(d='/home/claude/kho/src'):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=d));threading.Thread(target=s.serve_forever,daemon=True).start();return f'http://127.0.0.1:{s.server_port}/'
TIMES=[0,12,39.1,71.5,112.9,146.3,178.4,224.1,259.5,291.6,339.3,373.4,409.5,461.2,505.9,585.9,720.9,735.9]
def page(p,url=None):
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));u=url or server()
    pg.goto(u+'survival-worlds.html');pg.set_content(f'<base href="{u}"><style>@font-face{{font-family:Heavy;src:url(moon/OpenSans-ExtraBold.ttf)}}</style><canvas id=screen width=1920 height=1080></canvas>')
    pg.add_script_tag(url=u+'moon/film.js');pg.evaluate("async()=>{await document.fonts.load('30px Heavy');await MoonFortress.ready();window.CV=document.getElementById('screen');window.TT=%s;window.P=(t,d=true)=>{const i=TT.findLastIndex(s=>s<=t);MoonFortress.paint(i,Math.min((TT[i+1]-TT[i])*60-1,Math.max(0,Math.round((t-TT[i])*60))),d)}}"%json.dumps(TIMES));return b,pg
def sheet(pg,T,out,cols=6,w=480,crop=None,q=.86):
    d=pg.evaluate("""([T,cols,w,cr,q])=>{const h=Math.round(w*(cr?cr[3]/cr[2]:9/16)),o=document.createElement('canvas');o.width=cols*w;o.height=Math.ceil(T.length/cols)*h;const x=o.getContext('2d');x.imageSmoothingQuality='high';T.forEach((t,i)=>{P(t);const c=cr||[0,0,1920,1080];x.drawImage(CV,...c,(i%cols)*w,Math.floor(i/cols)*h,w,h);x.fillStyle='#000a';x.fillRect((i%cols)*w,Math.floor(i/cols)*h,64,16);x.fillStyle='#fff';x.font='12px sans-serif';x.fillText(t.toFixed(2),(i%cols)*w+4,Math.floor(i/cols)*h+12)});return o.toDataURL('image/jpeg',q)}""",[T,cols,w,crop,q]);open(out,'wb').write(base64.b64decode(d.split(',')[1]))
if __name__=='__main__':
    with sync_playwright() as p:
        b,pg=page(p);sheet(pg,json.loads(sys.argv[1]),sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 6,int(sys.argv[4]) if len(sys.argv)>4 else 480);b.close()
