# Outpost 17 · Countries By Kai

Tập đầu Mùa 2 dài 23:20, gồm 9,5 giây mở đầu, 15 màn trên cùng bản đồ và 50,5 giây tổng kết từ 22:29,5. Phiên bản dọc chỉ phát 11 giây mở đầu. Mỗi màn có hai đồng đội mới. Năm boss xuất hiện ở màn 3, 6, 9, 12 và 15.

## Xem trên máy

Từ thư mục gốc của dự án, chạy `python3 -m http.server 8000 --directory src` hoặc `py -m http.server 8000 --directory src` trên Windows. Mở [Mùa 2](http://localhost:8000/survival-worlds.html#mua-2) và chọn **Outpost 17**. Có thể vào [trực tiếp](http://localhost:8000/lantern-delta/) bằng đường dẫn cũ của nhánh. Không cần dịch vụ API hoặc video nguồn.

Mở trình phát bằng Chrome hoặc Edge mới. Bấm vào cảnh để tua, phím cách để dừng hoặc phát khi con trỏ nằm ngoài nút. Hai phím mũi tên trái/phải tua 5 giây. Nút Short đổi sang khung dọc. Khi xuất, giữ thẻ đang mở cho tới khi thấy thông báo hoàn thành. Bộ mã hóa sử dụng H.264 và ưu tiên AAC, dự phòng Opus. Trình duyệt cần WebCodecs và HTTPS hoặc localhost. Máy không có bộ mã hóa vẫn xem được.

## Kiểm tra

Chạy `node tools/check-outpost-17.mjs` từ thư mục gốc với Node 22 trở lên. Bài kiểm tra xác nhận 84.000 khung camera trong phạm vi bản đồ, 30 đội có điểm, 5 boss hết giáp do va chạm, sự kiện không bị tính đôi, giữ điểm qua các màn và đối chứng khi tắt hỏa lực. Mỗi lượt kiểm có 15 dòng kết quả, gồm số lần thủng phòng tuyến và máu sau sửa chữa.

## Thay kịch bản

Xuất JSON trong mục Kịch bản rồi sửa tiêu đề, tên màn, mô tả và seed nguyên từ 0 tới 2147483647. Mỗi màn giữ id theo thứ tự từ 1 đến 15. Bản nhập chỉ thay đổi trong phiên mở và không ghi đè tập khác. Nếu cần sửa thời lượng hoặc tuyến đường, chỉnh levels.mjs, camera.mjs và lịch âm thanh tương ứng.

## Cấu trúc

- levels.mjs và sim.mjs quản lý dữ liệu và va chạm ở 60 bước mỗi giây. Điểm ghi nhận từng lần trúng, gồm phần giáp của boss. Không dùng số điểm này làm số zombie.
- map.mjs tạo bản đồ tĩnh terrain.webp. scenery.mjs vẽ các công trình, cầu và xe sơ tán. Lệnh `node tools/bake-outpost.cjs` dùng @napi-rs/canvas để vẽ lại nền khi sửa bản đồ.
- actors.mjs, boss.mjs và animation.mjs vẽ riêng nhân vật, bóng, chớp sáng và dấu vết trên mặt đất. engine.mjs kết hợp từng lớp với camera và HUD.
- audio.mjs phối các bản nhạc có sẵn của dự án với hiệu ứng trong bộ nhớ. player.mjs và export.js dùng cùng bộ dựng khung. Mỗi bản MP4 chỉ chứa nội dung canvas và âm thanh.
- Không đưa video tham chiếu hay nhạc của video tham chiếu vào ứng dụng. Tên thư mục lantern-delta được giữ để các địa chỉ xem thử cũ còn dùng được.
