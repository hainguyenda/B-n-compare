# crop1.py out L t x y w h [scale]: a close look
import sys,subprocess,cv2
o,L,t,x,y,w,h=sys.argv[1],sys.argv[2],sys.argv[3],*map(int,sys.argv[4:8]);s=float(sys.argv[8]) if len(sys.argv)>8 else 2
subprocess.run(['python3','still.py','/tmp/c1.png','1','1920',f'{L}:{t}'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
im=cv2.imread('/tmp/c1.png')[y:y+h,x:x+w];cv2.imwrite(o,cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC))
