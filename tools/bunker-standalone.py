"""Package the episode as a single offline HTML document with no extra runtime."""
import base64
import json
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parent.parent / 'src'
out = Path(sys.argv[1])
template = (root / 'survival-bunker.html').read_text()
css = (root / 'survival-bunker.css').read_text()
template = re.sub(r'<link rel="stylesheet"[^>]+>', lambda _: '<style>'+css+'</style>', template)
template = template.replace('href="./', 'href="https://ban-do-studio.vercel.app/')
types = {'.mp3':'audio/mpeg', '.m4a':'audio/mp4', '.json':'application/json',
         '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.woff2':'font/woff2'}
assets = {}
for f in sorted([*(root/'bunker').rglob('*'), *(root/'thu-vien').glob('ham-ngam-*.webp')]):
    if f.suffix in types:
        assets[f.relative_to(root).as_posix()] = [types[f.suffix], base64.b64encode(f.read_bytes()).decode()]
loader = '''const assetURL=(()=>{
 const data=ASSETS
 const urls={}
 return url=>{
   const k=url.split('?')[0]
   if(!urls[k]){
     const [mime,string]=data[k]
     const bin=atob(string),arr=new Uint8Array(bin.length)
     for(let j=0;j<bin.length;j++)arr[j]=bin.charCodeAt(j)
     urls[k]=URL.createObjectURL(new Blob([arr],{type:mime}))
     delete data[k]
   }
   return urls[k]
 }
})()'''.replace('ASSETS', json.dumps(assets, separators=(',',':')))
def inline(m):
    f = m[1]
    s = (root / f).read_text()
    if f=='bunker/film.js':
        s=s.replace('i.src=s;','i.src=assetURL(s);')
        s=s.replace('url(${BASE}${f}.woff2)',"url(${assetURL(BASE+f+'.woff2')})")
        s=s.replace("fetch(BASE+'p/meta.json')","fetch(assetURL(BASE+'p/meta.json'))")
    if f=='bunker/mixer.js':
        s=s.replace("=>source[mode==='pilot'?'pilot':'story']", "=>assetURL(source[mode==='pilot'?'pilot':'story'])")
    if f=='survival-short.js':
        s=s.replace("'url(bunker/anton.woff2)'", "'url('+assetURL('bunker/anton.woff2')+')'")
    if f=='survival-bunker.js':
        s=s.replace("im.src='thu-vien/ham-ngam-'+key+'.webp'", "im.src=assetURL('thu-vien/ham-ngam-'+key+'.webp')")
        s=s.replace("im.src='bunker/fl/'+id+'.svg'", "im.src=assetURL('bunker/fl/'+id+'.svg')")
    if '</script' in s:
        raise ValueError(f)
    return '<script>\n'+s+'\n</script>'
page = re.sub(r'<script src="([^?"]+)(?:\?[^"]+)?"></script>',inline,template)
page = page.replace('<script>', '<script>'+loader+'</script>\n<script>',1)
assert '<script src=' not in page
out.write_text(page)
print(out.name, out.stat().st_size)
