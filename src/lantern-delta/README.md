# Outpost 17 · Salvo
Countries By Kai · Mùa 2 · Tập 01

Bản độc lập dài 17 phút 40 giây gồm 63.600 khung hình. Đoạn mở đầu dài 11 giây. Có 15 màn, 30 quốc gia và 5 boss. Bảng kết quả bắt đầu lúc 17:02.

## Xây thành

Mở trên bãi trống. Việt Nam dựng sở chỉ huy và vòng thành. Nhật tới ứng cứu, tiếp theo là xưởng xe của Pháp và Đức. Mỗi màn có mốc viện quân, đặt móng, hoàn tất và triển khai. Cổng mất độ bền khi zombie chạm thành. Nhà xuất hiện tại các ô cố định. Camera đổi hướng về cổng bị tấn công. Trận Tusker dùng cảnh cận cứu hộ riêng.

- 00:00 đến 00:18 — lấy đất, dựng sở chỉ huy và tường.
- 00:18 đến 00:46 — đợt đầu, kêu cứu, dựng ụ phòng thủ.
- 01:03 đến 01:29 — xưởng xe, xuất xưởng và khai hỏa.
- 06:45 và 10:06 — trực thăng và phi đội đầu tiên.
- 12:25 — Nhật được đưa tới bệnh viện đã dựng ở màn 5.

## Mở và xuất

Chạy `python3 -m http.server 8000 --directory src` từ thư mục gốc hoặc dùng `py -m http.server 8000 --directory src` trên Windows. Mở http://localhost:8000/survival-newyear.html và chọn Mùa 2 → Outpost 17 · Salvo. Có thể mở thẳng http://localhost:8000/lantern-delta/.

Chọn một cảnh ở bên phải để xem nhanh. Phím cách dừng hoặc phát khi con trỏ nằm ngoài các nút, hai phím mũi tên tua 5 giây. Nút Short đổi sang khung 9:16 có camera riêng. Dùng Chrome hoặc Edge có WebCodecs trên localhost hoặc HTTPS để xuất MP4. Giữ thẻ hoạt động trong khi xuất. Máy yếu có thể bỏ qua khung hình khi phát thử. Bộ xuất vẽ lại từng khung hình bằng thời gian cố định. Phiên bản web dùng các bản nhạc sẵn có trong dự án và hiệu ứng tổng hợp. Bản HTML ngoại tuyến còn có bản phối của đoạn cứu thương đã duyệt.

Kịch bản JSON cho phép thay tiêu đề, mục tiêu, thử thách, lời kết và seed. Mốc màn, diễn biến của cảnh cứu hộ và lịch vào đội được cố định. Nút khôi phục dùng lại dữ liệu trong levels.mjs.

## Kiểm tra

Chạy `node src/lantern-delta/check.mjs` bằng Node 22 trở lên để kiểm tra mốc, đợt zombie, va chạm, boss, kiểu đạn và số nước. Trong bảng kết quả, điểm là số lần chạm mục tiêu gồm cả giáp boss. Riêng đoạn cứu thương tính lần chạm Tusker. Mỗi lần chạm có thể đến từ một đồng đội hoặc phương tiện mang cờ nước đó.

## Các lớp dựng

- compound.mjs vẽ đất trống, thành, khu nhà và đội xây. levels.mjs định nghĩa thứ tự mở khóa.
- engine.mjs ghép bốn hướng nhìn quanh cùng căn cứ và điều phối camera.
- field/ chứa chuyển động đội hình, đạn hoạt hình và động tác phòng thủ. prism/ giữ trận cứu thương ở màn 12.
- scene.mjs và boss.mjs vẽ đòn đánh, ngắt điện và phản ứng của đội.
- player.mjs, audio.mjs và export.js điều khiển phát lại, âm thanh và xuất phim.

