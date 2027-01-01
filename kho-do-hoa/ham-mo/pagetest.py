# opens the page like a person would: hub, every button, JSON, a 25 s export
import sys,threading,http.server,functools,json,os
from playwright.sync_api import sync_playwright
R=next((a for a in sys.argv[1:] if a.startswith('http')),None)
if not R:
    H=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory='/home/claude/wt/mine/src');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start();R=f'http://127.0.0.1:{s.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required','--disable-blink-features=AutomationControlled']);x=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True);g=x.new_page();E=[]
    g.on('pageerror',lambda e:E.append(str(e)[:200]));g.on('response',lambda r:E.append(f'{r.status} {r.url}') if r.status>=400 else 0)
    g.goto(R+'survival-mine.html?solo=1');g.wait_for_function("!document.getElementById('play').disabled",timeout=60000);print('summary',g.inner_text('#summary'),'| steps',g.inner_text('#steps').replace('\n',' '))
    g.click('#play');g.wait_for_timeout(4000);print('clock while playing',g.inner_text('#clock'));g.click('#play')
    g.click('#steps button:nth-child(2)');g.wait_for_timeout(500);print('after level 8',g.inner_text('#clock'));g.screenshot(path='/home/claude/mine/page.png')
    j=json.loads(g.input_value('#code'));j['levels'][0]['title']='TEST TITLE';g.fill('#code',json.dumps(j));g.click('#jsonApply');print('json',g.inner_text('#note'),'|',g.inner_text('#steps button:nth-child(1)').replace('\n',' '));g.click('#jsonReset');print('reset',g.inner_text('#note'),'|',g.inner_text('#steps button:nth-child(1)').replace('\n',' '))
    if 'x' in sys.argv[1:]:
        g.select_option('#res','1280');g.select_option('#fps','30')
        with g.expect_download(timeout=560000) as d:g.click('#export')
        d.value.save_as('/home/claude/mine/export-test.mp4');print('export',g.inner_text('#status'))
    for q in ['survival-worlds.html#mine','survival-worlds.html','survival-newyear.html?solo=1','survival-train.html?solo=1','survival-station.html?solo=1']:
        h=x.new_page();n=len(E);h.on('pageerror',lambda e:E.append(q+' '+str(e)[:200]));h.goto(R+q);h.wait_for_timeout(5000);h.screenshot(path='/home/claude/mine/pg_'+q.split('.')[0]+('_mine' if '#' in q else '')+'.png');print(q,h.title(),'errors',len(E)-n);h.close()
    print('ERR',E);b.close()
