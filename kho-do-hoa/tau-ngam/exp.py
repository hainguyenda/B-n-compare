import sys,time
from serve import *
kind=sys.argv[1];u=server('/home/claude/kho/src')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':1440,'height':1250},accept_downloads=True);pg=c.new_page();err=[]
    pg.on('pageerror',lambda e:err.append(str(e)[:300]));pg.goto(u+'survival-submarine.html');pg.wait_for_selector('#play:not([disabled])',timeout=60000);t0=time.time()
    if kind=='clip':
        pg.evaluate(f"seek.value={sys.argv[2]};seek.oninput()");pg.select_option('#scope','clip');print('default',pg.eval_on_selector('#fps','e=>e.value'),pg.eval_on_selector('#res','e=>e.value'),flush=True)
        with pg.expect_download(timeout=1500000) as d:pg.click('#export')
    else:
        pg.select_option('[data-k=pick]',sys.argv[2]);pg.wait_for_timeout(1500);print(pg.inner_text('[data-k=info]'),flush=True)
        with pg.expect_download(timeout=1500000) as d:pg.click('[data-k=export]')
    f=f'/home/claude/submarine/{kind}{sys.argv[2]}.mp4';d.value.save_as(f);print(kind,d.value.suggested_filename,'%.0fs'%(time.time()-t0),pg.inner_text('#status') if kind=='clip' else pg.inner_text('[data-k=status]'),err,flush=True);b.close()
