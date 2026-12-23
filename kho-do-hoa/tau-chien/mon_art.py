from run import *
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print(e));pg.goto(f'http://127.0.0.1:{srv.server_port}/blank.txt')
    for k,d in pg.evaluate(open('mon_art.js').read()).items():open(f'p/{k}.'+('webp' if k.startswith('ship') else 'png'),'wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
