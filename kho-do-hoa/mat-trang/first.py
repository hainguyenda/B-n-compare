from mrun import *
u=server()
with sync_playwright() as p:
    for t in [0,2.5,5,7,9.5,11.5,12.2,20,40,70,100,130,160,190,220,250,290,320,350,390,430,470,506,520,580,615,700,730]:
        b,pg=page(p,u)
        try:pg.evaluate("t=>P(t)",t)
        except Exception as e:print(t,str(e)[:200])
        b.close()
print('xong')
