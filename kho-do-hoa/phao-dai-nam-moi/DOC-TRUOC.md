# New Year Fortress: đọc trước khi sửa
- Phim ghép từ các file ở đây bằng `build.py` thành `src/newyear/film.js`. Sửa ở đây rồi ghép lại, đừng sửa thẳng film.js.
- `city.js` quảng trường, `tower.js` tháp 7 tầng (tầng mới mọc ở DƯỚI), `crew*.js` 25 bạn, `zed.js` zombie dự tiệc, `horde.js` đường đi và nguyên nhân rơi, `fight.js` đạo cụ, `boss.js` 4 trùm, `story2..6.js` từng level, `hook.js` mở đầu, `play.js` khung hình và bảng giờ.
- Luật: zombie chỉ rơi khi có đạo cụ chạm hoặc nguyên nhân nhìn thấy được. Sửa xong chạy `cause.py` (phải BAD 0), `sweep.py`, `seek60.py`, `spike.py`.
- Nước vào đội: L1 Anh · L2 Ấn, Mỹ, Việt Nam · L3 Nhật, Hàn · L4 Philippines, Indonesia · L5 Ý, Pháp · L6 Argentina, Brazil · L7 Mexico, Colombia, Thổ Nhĩ Kỳ · L8 Đức · L9 Úc, Thái · L10 Ba Lan, Ai Cập · L11 Thuỵ Điển, Nam Phi · L12 Nigeria, Ả Rập Xê Út · L13 Canada = 25.
- QR chỉ có một lần, ở màn kết. Âm thanh ghép từ kho có sẵn (`sound.py`), không có giọng đọc.
- `intro.js` 3,6 giây đầu: bình luận của khán giả, quả địa cầu của kênh thả tim, tim hoá confetti rồi vào hook. Nền là chính cảnh mở hook lùi 3,6 giây nên nối liền. Đổi độ dài ở `INTRO` (story2.js) thì dời mốc cắt Short và mốc chương.
- `raid.js` diễn xuất zombie (đẩy tường, lao húc, chồng nhau leo, chạy tới quật bóng) và phản ứng của bóng bị quật (bay, nảy, lăn, choáng, chạy về hoặc được kéo về). `anew.js` là bản vá L1 đến MAX: ai làm gì, lúc nào, Việt Nam vào từ L2. Kịch bản cũ trong story*.js vẫn giữ vì hook dùng nguyên các cảnh đó (cờ `OLD` trong play.js); đừng xoá.
- Không giảm zombie: đếm bằng `dem.py film.js`. `where.py` vẽ thử mọi khung để tìm khung lỗi, `samehook.py` so hook và ending với bản 645faf5 (cần film_645.js).
