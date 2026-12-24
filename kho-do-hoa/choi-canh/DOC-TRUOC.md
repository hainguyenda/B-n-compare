# Tập Chòi canh: 25 Countries Build a ZOMBIE WATCHTOWER

Trang xem thử: `src/survival-tower.html`, phim: `src/tower/film.js`. Nhánh `choi-canh-preview`, chưa nối vào menu app và chưa gộp vào `main`.

- 11:26, mở đầu 9 giây + 15 level + màn kết. Hình vẽ bằng code, sprite zombie và súng dùng lại bộ của tập Tàu chiến và Hầm ngầm.
- 4 trùm mới: Timberjaw (hải ly gặm tháp), Old Knuckles (khỉ giật cầu), Lanky Jack (cà kheo), The Hollow Tower (tháp ma ghép từ các chòi đã sập).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc nền tập Hầm ngầm, Tàu chiến và hiệu ứng có sẵn (kể cả của tập Noel) theo mốc thời gian phim này.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/tower/`.
2. `python3 build.py` ghép các file `.js` thành `film.js`.
3. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py` để xếp lại tiếng, ra `am-thanh.m4a`.

## File
- `world.js` trời, núi, vực · `fort.js` ba tháp, phòng, cầu, thang, vũ khí · `cast.js` quốc gia, zombie · `boss.js` 4 boss
- `story.js` mở đầu, level 1–5 · `story2.js` 6–10 · `story3.js` 11–14 · `story4.js` MAX và màn kết · `play.js` máy phim, bảng LEVEL, thoại, JSON

## Kiểm tra
- `sweep.py` quét lỗi cả phim · `jump.py` tìm chỗ giật, đứng hình · `sheet.py out.jpg cột rộng L4:24 ...` ảnh nhiều khung
- `page.py` thử trang, JSON, phát · `exp.py clip 346.4` và `exp.py short 0` xuất thử MP4 · `perf2.py` so tốc độ vẽ với tập Noel

Hai góc trái và phải giữa màn kết (từ 11:14) để trống cho end screen của YouTube.
