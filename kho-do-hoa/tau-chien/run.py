import http.server,threading,functools,base64,json,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def handle(s):
        try:super().handle()
        except ConnectionError:pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/ship'));threading.Thread(target=srv.serve_forever,daemon=True).start()
open('/home/claude/ship/i.html','w').write('<!doctype html><meta charset=utf-8><body><script src=film.js></script>')
def page(p,scale=1):
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') else None)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/i.html');pg.evaluate(f"async()=>{{window.A=await makeShipFilm({{scale:{scale}}})}}");return b,pg
def shots(pg,L,out,cols=3,w=640,q=.85):
    d=pg.evaluate("""([L,cols,w,q])=>{const o=document.createElement('canvas'),h=w*9/16;o.width=cols*w;o.height=Math.ceil(L.length/cols)*h;const x=o.getContext('2d');L.forEach(([n,u,cam],i)=>{A.frame(A.LV[n-1],u,cam?{cam,hud:0}:{});x.drawImage(A.cv,(i%cols)*w,Math.floor(i/cols)*h,w,h)});return o.toDataURL('image/jpeg',q)}""",[L,cols,w,q]);open(out,'wb').write(base64.b64decode(d.split(',')[1]))
if __name__=='__main__':
    with sync_playwright() as p:
        b,pg=page(p,float(sys.argv[3]) if len(sys.argv)>3 else .5);print(pg.evaluate("()=>JSON.stringify(A.stat)"));shots(pg,json.loads(sys.argv[1]),sys.argv[2]);b.close()
