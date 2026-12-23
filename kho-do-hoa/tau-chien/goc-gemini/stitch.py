# Joins the 1:1 pieces captured from the page: python3 stitch.py out.png W H id@x,y ...
import sys,glob
from PIL import Image
D='/tmp/claude-tool-results/c054fdd7-4546-5f95-b7ef-69a8cc296339/'
out,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);im=Image.new('RGB',(W,H))
for a in sys.argv[4:]:
    k,p=a.split('@');x,y=map(int,p.split(','));f=glob.glob(D+f'*{k}*')[0];t=Image.open(f).convert('RGB');im.paste(t,(x,y));print(k,t.size)
im.save(out)
