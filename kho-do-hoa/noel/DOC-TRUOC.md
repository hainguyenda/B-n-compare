# Tập Noel: 25 Countries Build a CHRISTMAS FORTRESS

Đã nối vào trang chủ app (Mùa 1, thẻ Noel). Trang: `src/survival-noel.html`, phim: `src/noel/film.js`.

- 11:33, mở đầu 9 giây + 15 level + màn kết. Toàn bộ hình vẽ bằng code, sprite zombie dùng lại bộ Gemini của các tập trước, phủ băng và đội mũ Santa.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/noel/`.
2. `python3 build.py` ghép các file `.js` thành `film.js`.
3. Đổi mốc thời gian, súng hay boss thì chạy `python3 score.py` để làm lại tiếng, rồi mã hóa AAC thành `am-thanh.m4a`.

## File
- `cast.js` quốc gia, zombie, mũ · `boss.js` 4 boss · `world.js` trời, tuyết · `base.js` pháo đài, cây, xe
- `story.js`, `story2.js`, `story3.js` nội dung từng level · `play.js` máy phim, bảng LEVEL, thoại, JSON
- `moonref.js` hàm vẽ dùng chung, lấy từ tập Mặt Trăng · `sound.py`, `score.py` nhạc và hiệu ứng

## Kiểm tra
- `sweep.py` quét lỗi cả phim · `jump.py` tìm chỗ giật, đứng hình · `hats.py` đếm nhân vật thiếu mũ
- `sheet.py out.jpg cột rộng L4:24 ...` ảnh nhiều khung · `board.py` concept board · `page.py` thử trang, JSON, xuất MP4

Nhạc là các bài Giáng sinh đã hết bản quyền, tự phối bằng code.

## Màn kết
Lời xin đăng ký bắt đầu ở 11:21 (hàm `thankYou` trong `story3.js`), không có tiếng riêng, dựa vào nhạc sẵn có. Mốc `THANKS=16` khớp tiếng `win`. `same.py` so phim mới với bản đã đẩy để chắc phần trước màn kết không đổi.

Xuất 60 FPS như mọi video của kênh.
