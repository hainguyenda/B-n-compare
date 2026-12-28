# New Year Fortress (bản thử): kết quả kiểm tra 28/12/2026
| Việc | Kết quả |
|---|---|
| Độ dài | 13:03,5 (intro bình luận + tim 3,6 giây, hook gốc 11,5 giây, 15 level, trùm cuối, kết) |
| Cả phim vẽ ra được | 1.903 khung rải đều, 0 lỗi |
| Zombie rơi có nguyên nhân | `cause.py`: 39 cú chạm đều trúng, 0 con rơi vô cớ / nhảy chỗ |
| Tua 60 mốc ngẫu nhiên | nội dung trùng; 3 mốc lệch 2 đến 4 trên 921.600 giá trị màu ở mép nét, mắt không thấy |
| Nhảy hình giữa hai khung | soi cả phim 60 khung/giây; còn lại là chuyển level, đèn nhấp nháy và số đếm ngược, đều cố ý |
| Khớp tay | `rig.py` không còn tay bị kéo dài; 51 điểm máy ghi chú, phần lớn là khuỷu tay Anh lúc quay cót nhanh |
| Đếm ngược | 10 đến 0 khớp bảng giờ, kim chỉ 12:00 lúc hiện chữ 2027 |
| 25 cờ, số nước | 1 tăng dần tới 25 ở L13, không tụt |
| QR | đọc ra đúng https://www.youtube.com/@CountriesByKai, chỉ hiện một đoạn 768,1 đến 782,1 giây (đo trước khi thêm intro, cộng 3,6 giây) |
| Trang trên app | mở, phát, dừng, tua, JSON (nạp, báo lỗi, về gốc, tải) chạy đúng; 11 tập cũ vẫn mở |
| Clip 25 giây 1080p60 xuất từ trang | 1.500 khung, tiếng lệch 0,0 ms, 42 MB, 1,4 phút |
| Short 9:16 xuất từ trang | 1080x1920, 660 khung, 11 giây, không có trùm, có lời mời xem tập dài |
| RAM trình duyệt lúc xuất clip | cao nhất khoảng 1,9 GB |

**Chưa thử:** xuất cả tập 13 phút; máy Windows thật; huỷ giữa chừng và hết ổ đĩa ở riêng tập này (bộ xuất chép từ tập Tàu cứu hộ, tập đó đã thử).

## Thêm intro bình luận + tim, 28/12 (trưa)
| Việc | Kết quả |
|---|---|
| Bình luận | đọc lại trên YouTube, tập Watchtower: "New year fortress please 😊" của @陽光群島-j2w, chép đúng từng chữ; không hiện số like hay trả lời; ảnh đại diện vẽ chữ "陽", không dùng ảnh thật |
| Hook gốc của 9ac95d2 | `same.py`: đủ 690 khung giống hệt, chỉ dời 3,6 giây; 80 mốc rải ở mọi level và màn kết cũng giống hệt |
| Âm thanh | 6 đoạn rải cả phim lệch 0,0 ms so với bản cũ sau khi dời 3,6 giây |
| Xuất 0:00 đến hết hook từ trang | 1080p60, 906 khung, 15,1 giây, có tiếng |
| Short 11 giây | mốc cắt dời theo, xuất lại đủ 660 khung |

Thêm số 2026 vàng kim trên đôi mắt ở khung LEVEL MAX ? (28/12, 11:15): các khung trước 13,65 giây, đôi mắt, chữ LEVEL MAX ? và các level giống hệt bản 0b899a9.

## Zombie diễn có mục đích, Việt Nam vào từ Level 2, 28/12 (chiều)
| Việc | Kết quả |
|---|---|
| Zombie | xem bảng dưới; không level nào ít hơn bản 645faf5 |
| Đứng tại chỗ quơ tay, L1 đến MAX | 2.812 giây cộng dồn trước, 97 giây sau |
| `cause.py` | 0 con rơi vô cớ, 0 cú chạm hụt; 12 ghi chú còn lại đều là Philippines cưỡi chó bóng ở L4 (có từ bản cũ) |
| Vẽ thử từng khung | bắt được 1 khung lỗi ở 5:01,1 (sai số làm tròn), đã sửa; vẽ lại 4.000 mốc rải đều, 0 lỗi |
| Hook 0 đến 15,1 giây và màn kết | hook 906 khung, kết 141 mốc: giống hệt bản 645faf5; tiếng hook giống hệt |
| Tua 60 mốc ngẫu nhiên | 1 mốc lệch 12 trên 921.600 giá trị màu ở mép nét |
| Âm lượng | -16,0 LUFS (trước -16,2) |

| Level | Tổng trước | Tổng sau | Nhiều nhất cùng lúc trước | sau |
|---|---|---|---|---|
| 1 | 19 | 22 | 14 | 17 |
| 2 | 16 | 20 | 14 | 19 |
| 3 | 23 | 28 | 19 | 23 |
| 4 | 17 | 28 | 7 | 20 |
| 5 | 17 | 32 | 8 | 20 |
| 6 | 35 | 45 | 23 | 41 |
| 7 | 17 | 24 | 11 | 17 |
| 8 | 13 | 25 | 9 | 19 |
| 9 | 20 | 26 | 15 | 22 |
| 10 | 19 | 26 | 18 | 25 |
| 11 | 23 | 31 | 14 | 18 |
| 12 | 13 | 21 | 6 | 13 |
| 13 | 35 | 42 | 31 | 37 |
| 14 | 26 | 32 | 14 | 20 |
| MAX | 19 | 26 | 16 | 25 |
