# EP10 Trạm vũ trụ: The Station With One Airlock

Trang: `src/survival-station.html`, phim: `src/station/film.js`. Bản thử ở nhánh `ep10-tram-vu-tru`, chưa lên `main`.

- 13:12, mở đầu 12,3 giây + 15 level + màn kết. Mọi thứ trong trạm là đồ hoạt hình tưởng tượng, không mô tả thiết bị thật.
- 4 trùm: Dishface (vệ tinh chết, L4), Frostfang (sói sao chổi, L8), Globula (khối nhầy, L12), Old Breathless (quái bóng hút không khí, MAX).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc và hiệu ứng có sẵn trong app.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang.

## Khác Mặt Trăng
Không có mặt đất. Trạm trôi trong quỹ đạo, một khoang lớn thành bánh xe nhiều khoang. Mọi khoang đi chung MỘT cửa airlock.

## Mạch truyện
Lon một khoang thủng (1) → vườn cầu nuôi oxy (2) → vòm khiên ánh sáng: khiên hoặc đèn (3) → Dishface, lấy cánh của nó làm Sun Wings (4) → robot Fixie bị bắt và tự thoát (5) → dây cứu hộ người nối người (6) → mở vòng oxy, quay văng zombie (7) → Frostfang cắn mất khoang ngủ (8) → nối tay cứu bốn bạn, bánh xe làm tời (9) → cháy nắng, áo nước (10) → kẻ trốn vé, cửa cho từng khoang (11) → Globula, đệm thạch (12) → bão mảnh vỡ, Brazil kẹt ngoài cửa (13) → quá yên (14) → Old Breathless hút hết hơi, tắt đèn và khiên để cứu khoang ngủ (MAX) → đóng cửa (kết).
Khoang mất (dây, bồn, kính) thì mất tới hết phim.

## Bộ nhớ khi xuất
`layer()` giữ ảnh vẽ sẵn, mỗi khung `tidy()` bỏ ảnh lâu không dùng khi quá 120 MB. KHÔNG tạo ảnh zombie đổi màu mỗi khung. Trang dùng `src/station/export.js` (bản xuất an toàn chép từ nhánh `sua-xuat-video`), không đụng bộ xuất của tập khác.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/station/`.
2. `python3 build.py` ghép thành `film.js`. Đổi mốc thời gian thì chạy `python3 sound.py`.

## Kiểm tra
`rig.py` khớp tay · `sweep.py` lỗi cả phim · `jump.py` giật, đứng hình · `crew.py` đếm quốc gia và số việc mỗi bạn · `seek.py` tua · `nan.py` số hỏng · `still.py`, `film2mp4.py` ảnh và đoạn phim.
