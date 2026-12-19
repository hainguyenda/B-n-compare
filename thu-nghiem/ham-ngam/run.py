import base64,http.server,threading,functools,json,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/art'));threading.Thread(target=srv.serve_forever,daemon=True).start()
LOAD='''async()=>{const M=await(await fetch('p/meta.json?'+Math.random())).json(),I={};for(const k of Object.keys(M)){const i=new Image();i.src='p/'+k+'.png';await i.decode();I[k]=await createImageBitmap(i)};window.I=I;window.M=M;for(const s of ['boss.js','scene.js']){const r=await fetch(s);if(r.ok)(0,eval)(await r.text())}}'''
def page(p):
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto(f'http://127.0.0.1:{srv.server_port}/blank.html');pg.evaluate(LOAD);return b,pg
def img(pg,js,out):open(out,'wb').write(base64.b64decode(pg.evaluate(js).split(',')[1]))
