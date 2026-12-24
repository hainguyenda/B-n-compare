# Tập Núi lửa: 25 Countries Build a VOLCANO FORTRESS

Trang xem thử: `src/survival-volcano.html`, phim: `src/volcano/film.js`. Nhánh `nui-lua-preview`, chưa nối vào menu app và chưa gộp vào `main`.

- 11:08, mở đầu 12 giây + 15 level + màn kết. Hình vẽ bằng code, sprite zombie và súng dùng lại bộ của tập Tàu chiến và Hầm ngầm, phủ thêm tro, nham thạch, đá.
- 4 trùm mới: Boulderback (rùa cõng núi lửa), Scorchtail (kỳ giông bơi trong nham thạch), The Basalt Brothers (hai người đá), The Lava King.
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc nền tập Hầm ngầm, Tàu chiến và hiệu ứng có sẵn (kể cả của tập Noel) theo mốc thời gian phim này.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Mạch truyện
Bếp đá một người → tường đá (2) → lò rèn, cổng sắt (3) → rùa núi lửa, nham thạch dâng (4) → trạm làm mát, pháo băng (5) → bão tro, quạt lớn (6) → đảo chìm, sàn thép 6 chân (7) → kỳ giông phá cầu, 6 bạn kẹt (8) → đường đá trên nham thạch, cứu đủ 6 rồi mới phá bờ (9) → bể nước, lõi năng lượng (10) → dù khổng lồ (11) → kích nâng cả pháo đài (12) → cướp biển nham thạch (13) → đêm yên lặng, giọt nước nhỏ từ nồi mì (14) → Lava King, hết nước, cả đội tạo mưa (MAX).
Giọt nước ở level 14 là manh mối cho cách thắng ở MAX, đừng bỏ.

## Khớp tay chân boss (`rig.js`), dùng lại cho mọi tập
- Vẽ tay chân bằng `limb(vai x,y, bàn tay x,y, dài 1, dài 2, [hướng khuỷu], [rộng vai, khuỷu, cổ tay], màu)`; vẽ bàn tay ở `e[2],e[3]` xoay theo `e.a`. Bàn chân thêm `{leg:1}`.
- Đưa tay từ chỗ này sang chỗ khác bằng `swing(vai, từ, đến, k)`, đừng `mix` thẳng qua vai. Đổi tư thế phải có ít nhất 0,3 giây chuyển.
- Sửa boss hay kịch bản xong thì chạy `python3 rig.py`: nó soi từng khớp 30 lần mỗi giây trong cả phim, phải ra `PROBLEMS 0` mới giao.

## Mở đầu (`hook.js`), một mô típ cho mọi tập
Khoảng 4 giây cảnh căng thật, không có boss → LEVEL 1 ? → LEVEL 10 ? → LEVEL 14 ? chỉ là bóng đen → LEVEL MAX ? tối đen, chỉ mở mắt. Không để lộ boss trong mở đầu.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/volcano/`.
2. `python3 build.py` ghép các file `.js` thành `film.js`.
3. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py` để xếp lại tiếng, ra `am-thanh.m4a`.

## File
- `world.js` trời, núi lửa, đảo, hồ nham thạch · `fort.js` ba tháp, sàn thép, dù, vũ khí · `cast.js` quốc gia, zombie · `boss.js` 4 boss
- `story.js` mở đầu, level 1–5 · `story2.js` 6–10 · `story3.js` 11–14 · `story4.js` MAX và màn kết · `play.js` máy phim, bảng LEVEL, thoại, JSON

## Kiểm tra
- `rig.py` bắt lỗi khớp boss · `crop.py` phóng to khớp
- `sweep.py` quét lỗi cả phim · `jump.py` tìm chỗ giật, đứng hình · `crew.py` đếm quốc gia từng level, tìm ai đứng trên không · `sheet.py out.jpg cột rộng L4:24 ...` ảnh nhiều khung
- `page.py` thử trang, JSON, phát · `exp.py clip 334` và `exp.py short 0` xuất thử MP4 · `perf2.py` so tốc độ vẽ với tập Noel

Hai góc trái và phải giữa màn kết (từ 10:57) để trống cho end screen của YouTube.
