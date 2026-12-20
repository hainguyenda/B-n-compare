import base64,http.server,threading,functools,json,sys,time
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/film'));threading.Thread(target=srv.serve_forever,daemon=True).start()
open('/home/claude/film/blank.html','w').write('<!doctype html>')
def page(p):
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto(f'http://127.0.0.1:{srv.server_port}/blank.html')
    pg.evaluate("async()=>{for(const s of ['boss.js','film.js'])(0,eval)(await(await fetch(s)).text());window.A=await makeFilm()}");return b,pg
