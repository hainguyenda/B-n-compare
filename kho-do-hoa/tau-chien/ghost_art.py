from run import *
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(f'http://127.0.0.1:{srv.server_port}/blank.txt');pg.on('pageerror',lambda e:print(e))
    r=pg.evaluate(open('ghost_art.js').read());sv=lambda n,d:open(n,'wb').write(base64.b64decode(d.split(',')[1]))
    sv('p/ghost.png',r['hull']);[sv(f'p/sail{i}.png',d) for i,d in enumerate(r['sails'])];print(r['PORT']);b.close()
