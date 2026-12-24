import http.server,threading,functools,base64
from playwright.sync_api import sync_playwright
def server(root='/home/claude/submarine'):
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
        def handle_one_request(s):
            try:super().handle_one_request()
            except (ConnectionError,BrokenPipeError):s.close_connection=True
        def do_GET(s):
            r=s.headers.get('Range');f=s.translate_path(s.path)
            import os,re
            m=re.match(r'bytes=(\d+)-(\d*)',r or '')
            if not m or not os.path.isfile(f):return super().do_GET()
            n=os.path.getsize(f);a=int(m[1]);z=min(int(m[2] or n-1),n-1)
            s.send_response(206);s.send_header('Content-Type',s.guess_type(f));s.send_header('Accept-Ranges','bytes');s.send_header('Content-Range',f'bytes {a}-{z}/{n}');s.send_header('Content-Length',str(z-a+1));s.end_headers()
            with open(f,'rb') as h:h.seek(a);s.wfile.write(h.read(z-a+1))
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start();return f'http://127.0.0.1:{s.server_port}/'
