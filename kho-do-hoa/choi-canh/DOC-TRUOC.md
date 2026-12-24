# Tập Chòi canh: 25 Countries Build a ZOMBIE WATCHTOWER

Trang xem thử: `src/survival-tower.html`, phim: `src/tower/film.js`. Nhánh `choi-canh-preview`, chưa nối vào menu app và chưa gộp vào `main`.

- 11:29, mở đầu 12 giây + 15 level + màn kết. Hình vẽ bằng code, sprite zombie và súng dùng lại bộ của tập Tàu chiến và Hầm ngầm.
- 4 trùm mới: Timberjaw (hải ly gặm tháp), Old Knuckles (khỉ giật cầu), Lanky Jack (cà kheo), The Hollow Tower (tháp ma ghép từ các chòi đã sập).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc nền tập Hầm ngầm, Tàu chiến và hiệu ứng có sẵn (kể cả của tập Noel) theo mốc thời gian phim này.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Khớp tay chân boss (`rig.js`), dùng lại cho mọi tập
- Vẽ tay chân bằng `limb(vai x,y, bàn tay x,y, dài 1, dài 2, [hướng khuỷu], [rộng vai, khuỷu, cổ tay], màu)`; vẽ bàn tay ở `e[2],e[3]` xoay theo `e.a`. Bàn chân thêm `{leg:1}`.
- Đưa tay từ chỗ này sang chỗ khác bằng `swing(vai, từ, đến, k)`, đừng `mix` thẳng qua vai. Đổi tư thế phải có ít nhất 0,3 giây chuyển.
- Sửa boss hay kịch bản xong thì chạy `python3 rig.py`: nó soi từng khớp 30 lần mỗi giây trong cả phim, phải ra `PROBLEMS 0` mới giao.

## Mở đầu (`hook.js`), một mô típ cho mọi tập
Khoảng 4 giây cảnh căng thật, không có boss → LEVEL 1 ? → LEVEL 10 ? → LEVEL 14 ? chỉ là bóng đen → LEVEL MAX ? tối đen, chỉ mở mắt. Không để lộ boss trong mở đầu.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/tower/`.
2. `python3 build.py` ghép các file `.js` thành `film.js`.
3. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py` để xếp lại tiếng, ra `am-thanh.m4a`.

## File
- `world.js` trời, núi, vực · `fort.js` ba tháp, phòng, cầu, thang, vũ khí · `cast.js` quốc gia, zombie · `boss.js` 4 boss
- `story.js` mở đầu, level 1–5 · `story2.js` 6–10 · `story3.js` 11–14 · `story4.js` MAX và màn kết · `play.js` máy phim, bảng LEVEL, thoại, JSON

## Kiểm tra
- `rig.py` bắt lỗi khớp boss · `crop.py` phóng to khớp
- `sweep.py` quét lỗi cả phim · `jump.py` tìm chỗ giật, đứng hình · `sheet.py out.jpg cột rộng L4:24 ...` ảnh nhiều khung
- `page.py` thử trang, JSON, phát · `exp.py clip 346.4` và `exp.py short 0` xuất thử MP4 · `perf2.py` so tốc độ vẽ với tập Noel

Hai góc trái và phải giữa màn kết (từ 11:17) để trống cho end screen của YouTube.
