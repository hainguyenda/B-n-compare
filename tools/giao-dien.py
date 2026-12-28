#!/usr/bin/env python3
"""Writes the pages of the Country Survival episodes from ONE template, so they all look the same.
New episode: add a line to EP and run `python3 tools/giao-dien.py` from the repo root."""
import re,os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src')
WORLDS,EXPORT,SHORT,SMOOTH='survival-worlds.js?v=mua1e','survival-export.js?v=6.8','survival-short.js?v=3','survival-smooth.js?v=1'
# from the Moon on, the vertical cut is the 11-second teaser of survival-teaser.js
TEASER=['survival-short.js?v=4','survival-teaser.js?v=1']
CSS='<link rel="stylesheet" href="survival-worlds.css?v=season1"><link rel="stylesheet" href="survival-studio.css?v=1">'
UI='survival-studio.js?v=1'
JSON='''<h2>Kịch bản JSON</h2><p class="mut">Sửa tên level, lời thoại và bảng chữ. “at” là giây tính từ đầu level.</p>
 <div class="row" style="margin:10px 0"><button id="jsonOpen">Mở JSON</button><button id="jsonSave">Tải JSON</button><button id="jsonReset">Về bản gốc</button><input id="jsonFile" type="file" accept=".json,application/json" hidden></div>
 <textarea id="code" spellcheck="false" aria-label="Kịch bản JSON"></textarea><button id="jsonApply" class="go wide" disabled>Nạp JSON</button><p id="note" class="say" role="status"></p>'''
PLANE_JSON='''<h2>Kịch bản JSON</h2><p class="mut">Sửa từng level rồi bấm Nạp JSON.</p>
 <div class="row" style="margin:10px 0"><button id="open">Mở JSON</button><button id="save">Tải JSON</button><button id="sample">Về bản gốc</button><button id="visual-demo">Thử đồ họa mới · 30 giây</button><button id="return-project" hidden>Quay lại kịch bản của tôi</button><input id="file" type="file" accept=".json,application/json" hidden></div>
 <textarea id="code" aria-label="Kịch bản JSON" spellcheck="false"></textarea><button id="apply" class="go wide">Nạp JSON</button><p id="notice" class="say" role="status">Đang tải kịch bản…</p>'''
def about(*p):return '<h2>Tập này có gì</h2><div class="about">'+''.join(f'<p>{x}</p>' for x in p)+'<p>Tập này dựng thẳng bằng code nên chưa có kịch bản JSON để sửa.</p></div>'
def scope(secs):return f'<option value="all">Cả tập</option><option value="level">Level đang chọn</option><option value="clip">{secs} giây từ đây</option>'
# ids of the controls: the newer pages use the first set, the Moon and Bunker 2 pages the second
A=dict(cv='film',play='play',clock='clock',sound='sound',steps='steps',export='export',progress='progress')
B=dict(cv='screen',play='go',clock='time',sound='audio',steps='list',export='save',progress='bar')
FPS1='<option value="60">60 FPS</option><option value="30">30 FPS</option>'
R1='<option value="1920">1080p</option><option value="1280">720p</option>';R2='<option value="1">1080p</option><option value="0.6666667">720p</option>'
SLOW='Cả tập 1080p 60 FPS mất khoảng 60–90 phút trên máy tính. Dùng Chrome hoặc Edge, để tab mở.'
EP=[
 dict(file='plane',nav='plane',vi='Máy bay',cover='plane-cover.webp?v=season1',size=(1280,720),clip=5,res=R1,aside=PLANE_JSON,scripts=[SHORT],module='survival-plane.js?v=ui1'),
 dict(file='bunker',nav='bunker',vi='Hầm ngầm · Part 1',cover='bunker-cover.webp?v=1',size=(1280,720),clip=15,res=R2,scripts=['bunker/boss.js?v=1','bunker/film.js?v=6',SHORT,'survival-bunker.js?v=ui1'],
  aside=about('Mở đầu 11 giây cắt từ cảnh thật. Căn cứ đào dần từ một cái chòi thành pháo đài 4 tầng. 25 nước, mỗi nước một việc: vác đạn, sửa chữa, nấu ăn, cứu thương, leo thang lên xuống.','4 boss: Sâu khoan (level 4), Máy xúc mộ (level 7), Nhện chúa (level 10), Vua hầm (level 12). Số zombie bị hạ là số thật trong trận.')),
 dict(file='bunker-part2',nav='bunker2',vi='Hầm ngầm · Part 2',cover='bunker/part2-cover.webp',size=(1920,1080),ids=B,clip=30,info='10:57 · 15 level · 25 quốc gia · 5 boss',end=657,inline=True,scripts=['bunker/part2.js?v=1',SHORT],
  aside=about('25 nước giữ hai đường hầm, tiếp đạn và lắp pháo điện từ để chặn đợt tấn công ở level 15.','Các boss: Gã khổng lồ (level 4), Quái vật bay (7), Sâu khoan (9), Nhện chúa (12), Vua Hầm Ngầm (14).')),
 dict(file='moon',nav='moon',css="@font-face{font-family:Heavy;src:url('moon/OpenSans-ExtraBold.ttf') format('truetype')}",vi='Mặt Trăng',cover='moon/cover.webp?v=2',size=(1920,1080),ids=B,clip=30,info='12:15 · 15 level · 25 quốc gia · 5 boss',end=735.9,inline=True,scripts=['moon/film.js?v=5',*TEASER,SMOOTH],
  aside=about('25 quốc gia xây một pháo đài từ một lô cốt: tường, tháp súng, hầm ngầm, rồi nhấc cả pháo đài bay lên đánh mặt trăng.','Các boss: Crater Maw (level 3), Brood Carrier (9), Sun Eater (12), Eclipse Reaper (14), Moon Devourer (15).')),
 dict(file='ship',nav='ship',vi='Tàu chiến',cover='ship/cover.webp',size=(1280,720),clip=15,res=R2,scripts=['ship/film.js?v=7',*TEASER,SMOOTH,'survival-ship.js?v=7'],
  aside=about('Mở đầu 12 giây: rắn biển siết con tàu, cá mập phóng qua thuyền, rồi bốn bóng đen. Trùm cuối chỉ hiện đôi mắt và cái bóng. 25 nước đóng 6 đời tàu, từ thuyền cá đến pháo đài vàng, và mất 5 con.','Lần nào cũng thua thật, đóng tàu mới, đấu lại rồi mới thắng: bầy chim (level 2–3), cá mập BONEJAW (5–6), tàu ma THE HOLLOW WIDOW (9–10), rắn biển COILGRAVE (11–12), KING OF THE DROWNED (13–14).')),
 dict(file='noel',nav='noel',vi='Noel',cover='noel/cover.webp',clip=15,res=R1,aside=JSON,scripts=['noel/film.js?v=3',SMOOTH,*TEASER,'survival-noel.js?v=4']),
 dict(file='tower',nav='tower',vi='Chòi canh',cover='tower/cover.webp',clip=25,res=R1,aside=JSON,scripts=['tower/film.js?v=6',SMOOTH,*TEASER,'survival-tower.js?v=6']),
 dict(file='volcano',nav='volcano',vi='Núi lửa',cover='volcano/cover.webp',clip=25,res=R1,aside=JSON,scripts=['volcano/film.js?v=5',SMOOTH,*TEASER,'survival-volcano.js?v=5']),
 # its own copy of the safe exporter (export=), the other episodes keep theirs
 dict(file='submarine',nav='submarine',vi='Tàu ngầm',cover='submarine/cover.webp?v=2',clip=25,res=R1,aside=JSON,export='submarine/export.js?v=1',scripts=['submarine/film.js?v=3',SMOOTH,*TEASER,'survival-submarine.js?v=4']),
 dict(file='dam',nav='dam',vi='Đập nước',cover='dam/cover.webp',clip=25,res=R1,aside=JSON,scripts=['dam/film.js?v=2',SMOOTH,*TEASER,'survival-dam.js?v=2']),
 # its own copy of the safe exporter (export=), the other episodes keep theirs
 dict(file='station',nav='station',vi='Trạm vũ trụ',cover='station/cover.webp',clip=25,res=R1,aside=JSON,export='station/export.js?v=1',scripts=['station/film.js?v=1',SMOOTH,*TEASER,'survival-station.js?v=1']),
 dict(file='train',nav='train',vi='Tàu cứu hộ',cover='train/cover.webp',clip=25,res=R1,aside=JSON,export='train/export.js?v=1',scripts=['train/film.js?v=1',SMOOTH,*TEASER,'survival-train.js?v=1']),
 dict(file='newyear',nav='newyear',vi='Pháo đài Năm Mới',cover='newyear/cover.webp',clip=25,res=R1,aside=JSON,export='newyear/export.js?v=1',scripts=['newyear/film.js?v=1',SMOOTH,*TEASER,'survival-newyear.js?v=1']),
]
def head(title):return f'<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>Country Survival · {title}</title>\n{CSS}\n'
def top(vi,nav,info='Đang tải hình…'):return f'<header class="top"><a href="./">← Bản Đồ Studio</a><h1>Country Survival · {vi}</h1><span class="mut" id="summary">{info}</span></header>\n<nav class="survival-worlds" aria-label="Bản đồ Country Survival" data-world-nav="{nav}"></nav>\n'
def page(e):
    i=e.get('ids',A);old=i is B;w,h=e.get('size',(1920,1080));js=e.get('inline')
    code=''
    p=os.path.join(SRC,f"survival-{e['file']}.html")
    if js:code='<script>\n'+open(p,encoding='utf-8').read().split('<script>\n',1)[1].split('</script>')[0]+'</script>'
    chapter='<span id="chapter" hidden></span>' if e['file']=='plane' else ''
    talk='<label><input type="checkbox" id="dialog" checked> Lời thoại</label>' if old else ''
    levels=f'<div class="pad line"><h2>Các level <span class="mut">· vạch đỏ là level có boss</span></h2><div id="{i["steps"]}" class="steps"></div>'+('<div id="highlights" class="quick"></div>' if old else '')+'</div>'
    res='<select id="res" aria-label="Độ phân giải"><option>1080p</option></select>' if old else f'<select id="res" aria-label="Độ phân giải">{e["res"]}</select>'
    stage=f'''<div class="player"><div class="screen" style="background-image:url('{e['cover']}')"><canvas id="{i['cv']}" width="{w}" height="{h}" aria-label="Xem trước tập {e['vi']}"></canvas></div>
 <div class="pad row ctl"><button id="{i['play']}" class="go play" disabled>▶ Phát</button><input id="seek" class="bar" type="range" min="0" max="{e.get('end',100)}" step="0.01" value="0" aria-label="Tua phim"><output id="{i['clock']}" class="clock">0:00</output>{talk}<label><input type="checkbox" id="{i['sound']}" checked> Âm thanh</label><button id="full">Toàn màn hình</button></div></div>
 {levels}
 <div class="pad line"><h2>Xuất MP4</h2><div class="row"><select id="scope" aria-label="Phạm vi">{scope(e['clip'])}</select>{res}<select id="fps" aria-label="Tốc độ khung hình">{FPS1}</select><button id="{i['export']}" class="go" disabled>Xuất MP4</button><button id="cancel" hidden>Hủy xuất</button></div><progress id="{i['progress']}" max="1" value="0" hidden></progress><p id="status" class="say" role="status"></p><p class="mut hint">{SLOW}</p></div>'''
    if e['file']=='plane':
        stage=f'''<div id="animation">
 {stage}
 </div>
 <div id="source" hidden><iframe title="Video gốc từ Drive" referrerpolicy="no-referrer" allowfullscreen></iframe><div class="pad"><p class="mut">Đang dùng hình và tiếng từ tệp Drive. Chọn “Dựng từ mẫu” để chỉnh từng level bằng JSON.</p><div class="row hint"><a class="button primary" id="original" target="_blank" rel="noopener noreferrer">Tải MP4 gốc</a><a class="button" id="drive" target="_blank" rel="noopener noreferrer">Mở trong Drive</a><button id="generate">Dựng từ mẫu</button></div></div></div>'''
    if old:stage+='\n <div id="shorts"></div>'
    s=[WORLDS,e.get('export',EXPORT)]+e['scripts']+[UI];tags=''.join(f'<script src="{x}"></script>' for x in s)
    if e.get('module'):tags+=f'<script type="module" src="{e["module"]}"></script>'
    out=head(e['vi'])+(f"<style>{e['css']}</style>\n" if e.get('css') else '')+f'</head>\n<body><main>\n{top(e["vi"],e["nav"],e.get("info","Đang tải hình…"))}<div class="grid">\n<section class="panel" id="stage">\n {chapter}{stage}\n</section>\n<aside class="panel pad">\n {e["aside"]}\n</aside></div>\n</main>\n{tags}\n{code}\n</body></html>\n'
    open(p,'w',encoding='utf-8').write(out);print(e['file'],len(out))
# The short samples of Season 2 keep their own ids
S2=[
 dict(file='city',nav='city',vi='Thành phố mất điện',en='City Blackout',cv='cityFilm',play='cityPlay',seek='citySeek',t='cityTime',dur=44,sound='citySound',export='cityExport',cancel='cityStopExport',prog='cityProgress',note='exportNote',mark='cue',info='0:44 · bản mẫu',
  marks=[('4.4','Mất điện','0:04'),('12.5','Sửa sân ga','0:12'),('22.6','Lắp thang tời','0:22'),('29','Boss đổi pha','0:29')],js='survival-city.js?v=ui1',
  extra='<button id="cityRestart">Xem từ đầu</button>',opts='<select id="cityVersion" aria-label="Đối chiếu mốc"><option value="51">V5.1 · Bản đồ &amp; biến cố</option><option value="52">V5.2 · Hỏng và sửa ga</option><option value="53">V5.3 · Nâng cấp thấy từng bước</option><option value="54" selected>V5.4 · Boss ba pha</option></select>',
  about=['Từ ngã tư lên ga. Khôi phục điện và đưa cả đội lên tàu.','<span id="cityVersionInfo"></span>','<a href="survival-city-story.html">Thử rẽ nhánh: chuyến tàu cuối →</a>','<a href="city-blackout.html">Xem tập đầy đủ · City Blackout (8:00) →</a>']),
 dict(file='desert',nav='desert',vi='Sa mạc · Chuyến nước cuối',en='The Last Water Run',cv='desertFilm',play='desertPlay',seek='desertSeek',t='desertTime',dur=34,sound='desertSound',export='desertExport',cancel='desertCancel',prog='desertProgress',note='desertNote',mark='at',info='0:34 · bản mẫu',
  marks=[('3.2','Bão cát','0:03'),('15','Qua cầu gãy','0:15'),('25','Tới Oasis','0:25')],js='survival-desert.js?v=ui1',about=['Hộ tống cả ba bồn nước qua bão cát và cầu gãy tới trạm Oasis.']),
 dict(file='snow',nav='snow',vi='Núi tuyết · Cứu hộ',en='The Road to Snow Haven',cv='snowFilm',play='snowPlay',seek='snowSeek',t='snowTime',dur=36,sound='snowSound',export='snowExport',cancel='snowCancel',prog='snowProgress',note='snowNote',mark='at',info='0:36 · bản mẫu',
  marks=[('5.5','Tuyết lở','0:05'),('15','Kéo cáng cứu hộ','0:15'),('27','Về trạm sưởi','0:27')],js='survival-snow.js?v=ui1',about=['Mở lại đường núi, kéo đội bị kẹt lên và đưa cả sáu về trạm sưởi.']),
]
def sample(e):
    marks=''.join(f'<button data-{e["mark"]}="{a}">{n} · {b}<small>{t}</small></button>' for n,(a,b,t) in enumerate(e['marks'],1))
    out=head(e['vi'])+f'''</head>
<body><main>
{top(e["vi"],e["nav"],e["info"])}<div class="grid">
<section class="panel" id="stage">
 <div class="player"><div class="screen"><canvas id="{e['cv']}" width="1280" height="720" aria-label="Xem trước {e['vi']}"></canvas></div>
 <div class="pad row ctl"><button id="{e['play']}" class="go play">▶ Phát</button><input id="{e['seek']}" class="bar" type="range" min="0" max="{e['dur']}" step=".02" value="0" aria-label="Tua phim"><output id="{e['t']}" class="clock">0:00 / 0:{e['dur']}</output><label><input type="checkbox" id="{e['sound']}" checked> Âm thanh</label>{e.get('extra','')}<button id="full">Toàn màn hình</button></div></div>
 <div class="pad line"><h2>Các cảnh</h2><div class="steps">{marks}</div></div>
 <div class="pad line"><h2>Xuất MP4</h2><div class="row">{e.get('opts','')}<button id="{e['export']}" class="go">Xuất MP4</button><button id="{e['cancel']}" hidden>Hủy xuất</button></div><progress id="{e['prog']}" max="1" value="0" hidden></progress><p id="{e['note']}" class="say" role="status"></p><p class="mut hint">Xuất 720p 60 FPS. Dùng Chrome hoặc Edge, để tab mở.</p></div>
</section>
<aside class="panel pad"><h2>{e['en']}</h2><div class="about">{''.join(f'<p>{x}</p>' for x in e['about'])}</div></aside></div>
</main>
<script src="{EXPORT}"></script><script src="{e['js']}"></script><script src="{WORLDS}"></script><script src="{UI}"></script>
</body></html>
'''
    open(os.path.join(SRC,f"survival-{e['file']}.html"),'w',encoding='utf-8').write(out);print(e['file'],len(out))
if __name__=='__main__':
    for e in S2:sample(e)
    for e in EP:page(e)
