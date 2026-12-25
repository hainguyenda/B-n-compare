# EP10 Trạm vũ trụ: kết quả kiểm tra (đêm 25 rạng 26/12/2026)

Máy thử: Chrome trên Linux, 2 nhân, không card đồ hoạ. Xuất từ trang `survival-station.html` thật, đúng nút Xuất MP4. Cửa sổ chọn nơi lưu được thay bằng ổ trong trình duyệt. File của commit 2211443.

| Việc | Kết quả |
|---|---|
| Cả tập 1080p60 | 120,8 phút, 1.328,3 MB, H.264 High 1920×1080 60/1, 792,30 giây, 47.538/47.538 khung, giải mã hết không lỗi |
| Cả tập 720p30 | 48,4 phút (chạy chung máy với lượt 1080p60), 673,8 MB, 23.769/23.769 khung, giải mã hết không lỗi |
| Tiếng | có đủ, lệch tối đa 6,5 ms ở đầu, giữa, cuối |
| RAM trang khi xuất 1080p60 | 474 MB phút 5, 516 phút 53, 573 phút 116; đỉnh 820 MB; GPU 114 MB |
| Ảnh vẽ sẵn giữ trong bộ nhớ | 118 MB ở phút phim 1, 126 MB ở cuối phim (không tích lũy) |
| Short 11 giây | 1080×1920, 60 FPS, 660/660 khung, có tiếng |
| Bản xem thử trên Vercel | phát tới hết phim, xuất đoạn 25 giây 1080p60 xong (42,0 MB) |
| Tua | 60 mốc ngẫu nhiên giống hệt khi phát xuôi; tua trong lúc xuất vẫn ra đủ 750 khung |
| Hủy giữa chừng | báo "Đã hủy xuất.", bỏ file tạm, xuất lại được ngay |
| Lưu hỏng, ổ đầy | báo đúng lý do, không nhầm với hủy |
| Lỗi card đồ hoạ, bộ mã hoá đứng (giả lập) | tự chuyển chế độ an toàn và ra file đủ |
| JSON | nạp, lưu, mở file, về bản gốc, báo sai cú pháp: đúng |
| 13 trang tập khác và trang Tất cả thế giới | mở được, không lỗi; mã của các trang đó không đổi |
| Vẽ cả phim | 1.933 khung, 0 lỗi (trước lần chỉnh tay và mở đầu cuối cùng; hai lượt xuất cả tập sau đó cũng không lỗi) |
| Khớp tay | đo cả phim, rồi đo lại 4 level sửa sau cùng (5, 8, 9, 13); còn vài lần lệch 12% trong 1 khung, không có tay giãn hay bật |
| Quốc gia | 25/25 có mặt, mỗi bạn 9–16 kiểu hành động |

Chưa thử: máy Windows của Hải (card đồ hoạ thật, tiếng AAC, cửa sổ lưu file thật).
