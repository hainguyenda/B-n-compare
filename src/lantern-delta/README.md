# Outpost 17 · V3
Countries By Kai · Mùa 2 · Tập 01

Dài 17 phút 40 giây, 63.600 khung hình, 15 màn, 30 quốc gia, 5 boss, 273 câu thoại giữa trận.

## Mạch phim

- 00:00 đến 00:04 — đoàn tàu cuối kẹt giữa bầy zombie, không có boss.
- 00:04 đến 00:11 — bóng đen LEVEL 1, 10, 14, rồi LEVEL MAX chỉ mở mắt.
- 00:15 — Việt Nam nhặt được cái còi hỏng và treo lên sở chỉ huy. Còi được nhắc lại ở màn 5, 7, 11.
- 15:53 — thấy lại đoàn tàu, bạn nhỏ được kéo vào.
- 16:46 đến 17:10 — boss chặn hết radio nên còi là tín hiệu duy nhất. Còi làm boss choáng, tàu húc văng boss rồi chạy qua giữa thành.

Màn 1 tua nhanh lúc dựng trại (`openClock` trong levels.mjs). Số zombie: 26.147, bản V2.1 là 23.435.

## Mở và xuất

Chạy `python3 -m http.server 8000 --directory src` từ thư mục gốc hoặc dùng `py -m http.server 8000 --directory src` trên Windows. Mở http://localhost:8000/survival-newyear.html và chọn Mùa 2 → Outpost 17. Có thể mở thẳng http://localhost:8000/lantern-delta/.

Chọn một cảnh ở bên phải để xem nhanh. Phím cách dừng hoặc phát khi con trỏ nằm ngoài các nút, hai phím mũi tên tua 5 giây. Nút Short đổi sang khung 9:16 có camera riêng. Dùng Chrome hoặc Edge có WebCodecs trên localhost hoặc HTTPS để xuất MP4. Giữ thẻ hoạt động trong khi xuất. Máy yếu có thể bỏ qua khung hình khi phát thử. Bộ xuất vẽ lại từng khung hình bằng thời gian cố định. Phiên bản web dùng các bản nhạc sẵn có trong dự án và hiệu ứng tổng hợp. Bản HTML ngoại tuyến còn có bản phối của đoạn cứu thương đã duyệt.

Kịch bản JSON (phiên bản 3, vẫn nhận tệp 1 và 2) có trường `lines` cho lời thoại, và cho phép thay tiêu đề, mục tiêu, thử thách, lời kết và seed. Mốc màn, diễn biến của cảnh cứu hộ và lịch vào đội được cố định. Nút khôi phục dùng lại dữ liệu trong levels.mjs.

## Kiểm tra

Chạy `node src/lantern-delta/check.mjs` bằng Node 22 trở lên để kiểm tra mốc, đợt zombie, va chạm, boss, kiểu đạn và số nước. Trong bảng kết quả, điểm là số lần chạm mục tiêu gồm cả giáp boss. Riêng đoạn cứu thương tính lần chạm Tusker. Mỗi lần chạm có thể đến từ một đồng đội hoặc phương tiện mang cờ nước đó.

## Các lớp dựng

- compound.mjs vẽ đất trống, thành, khu nhà và đội xây. levels.mjs định nghĩa thứ tự mở khóa.
- engine.mjs ghép bốn hướng nhìn quanh cùng căn cứ và điều phối camera.
- field/ chứa chuyển động đội hình, đạn hoạt hình và động tác phòng thủ. prism/ giữ trận cứu thương ở màn 12.
- scene.mjs và boss.mjs vẽ đòn đánh, ngắt điện và phản ứng của đội.
- player.mjs, audio.mjs và export.js điều khiển phát lại, âm thanh và xuất phim.
- script.mjs giữ lời thoại gốc. talk.mjs đặt bong bóng, né bảng, mép khung và mặt boss.
- hook.mjs vẽ 11 giây mở đầu, dùng chung cho Short 9:16. train.mjs vẽ đoàn tàu, cái còi và đoạn kết.
