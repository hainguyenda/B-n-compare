import json,sys,time
from serve import *
u=server('/home/claude/kho/src')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':1440,'height':1250},accept_downloads=True);pg=c.new_page();err=[];bad=[]
    pg.on('pageerror',lambda e:err.append(str(e)[:300]));pg.on('console',lambda m:err.append(m.text[:300]) if m.type=='error' else None);pg.on('response',lambda r:bad.append((r.status,r.url)) if r.status>=400 else None)
    pg.goto(u+'survival-noel.html');pg.wait_for_selector('#play:not([disabled])',timeout=60000)
    print('levels',pg.locator('#steps button').count(),'|',pg.inner_text('#summary'),'| canvas',pg.evaluate("[film.width,film.height]"))
    J=lambda s:pg.evaluate(s)
    # JSON
    s=json.loads(J("code.value"));print('script levels',len(s['levels']),'keys',list(s['levels'][1].keys()))
    o=s['levels'][1]['title'];s['levels'][1]['title']='SANTA WORKSHOP'
    def app(t):pg.fill('#code',t);pg.click('#jsonApply');return pg.inner_text('#note')
    print('apply:',app(json.dumps(s)),'| list:',pg.locator('#steps button').nth(1).inner_text().replace('\n',' '))
    pg.reload();pg.wait_for_selector('#play:not([disabled])');print('after reload:',pg.locator('#steps button').nth(1).inner_text().replace('\n',' '))
    print('bad syntax:',app('{oops'));print('bad data:',app('{"levels":[]}'))
    print('bad sign:',app(json.dumps({'levels':[{'level':'x','signs':[{'at':1,'text':'A'*50}]}]})));s2=json.loads(json.dumps(s));s2['levels'][1]['title']=5;print('bad title:',app(json.dumps(s2)))
    with pg.expect_download() as d:pg.click('#jsonSave')
    d.value.save_as('/tmp/noel.json');j=json.load(open('/tmp/noel.json'));print('saved json title:',j['levels'][1]['title'])
    pg.click('#jsonReset');print('reset:',pg.inner_text('#note'),pg.locator('#steps button').nth(1).inner_text().replace('\n',' '))
    pg.set_input_files('#jsonFile','/tmp/noel.json');pg.wait_for_timeout(1500);print('open file:',pg.inner_text('#note'),pg.locator('#steps button').nth(1).inner_text().replace('\n',' '));pg.click('#jsonReset')
    # play
    pg.locator('#steps button').nth(4).click();a=J("+seek.value");pg.click('#play');pg.wait_for_timeout(6000);z=J("+seek.value");pg.click('#play');print('play 6s: %.2f -> %.2f'%(a,z))
    print('H264',J("VideoEncoder.isConfigSupported({codec:'avc1.640028',width:1280,height:720,bitrate:4e6,framerate:30}).then(r=>r.supported).catch(e=>String(e))"),'AAC',J("AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000}).then(r=>r.supported).catch(e=>String(e))"))
    # short exports: start, middle, end
    for i,(at,fps,res) in enumerate([(3,'30 FPS','720p'),(352,'60 FPS','720p'),(660,'30 FPS','1080p')]):
        J(f"seek.value={at};seek.oninput()");pg.select_option('#fps',label=fps);pg.select_option('#res',label=res);t0=time.time()
        with pg.expect_download(timeout=1500000) as d:pg.click('#export')
        f=f'/tmp/x{i}.mp4';d.value.save_as(f);print('export',at,d.value.suggested_filename,'%.0fs'%(time.time()-t0),pg.inner_text('#status'),flush=True)
    pg.evaluate("scrollTo(0,0)");pg.wait_for_timeout(500);pg.screenshot(path='/tmp/page.jpg',type='jpeg',quality=80,full_page=True)
    print('errors',err,'bad',bad);b.close()
