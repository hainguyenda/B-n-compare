# EP11 Tàu cứu hộ (bản thử): kết quả kiểm tra, 26/12/2026

Máy thử: Chrome trên Linux, 2 nhân, không card đồ hoạ. Xuất từ trang `survival-train.html` thật, đúng nút Xuất. Phim của commit 14a962c.

| Việc | Kết quả |
|---|---|
| Vẽ cả phim | 1.821 mốc, 0 lỗi; không có tọa độ hỏng |
| Khớp tay | đo tay ở 16 đoạn, từ level 1 tới màn kết. Độ dài tay 0,50–1,26 lần (trước khi sửa: Stumpkin 1,8, zombie ở L12 1,36) |
| Khớp còn sót | vài tay lệch chỗ nắm 12–23% trong 1–9 khung ở L8, L9, L13; Hàn Quốc giật 2 khung lúc trùm chộp cần cẩu (MAX 27,5 giây); Thổ Nhĩ Kỳ đổi tay 1 khung ở L6; Canada đổi sang tư thế bơm xe khi được cẩu lên (MAX 47,2 giây) |
| Nhảy chỗ | soi mọi khung 60 FPS bằng `spike.py`. Đã sửa: bướm Dustwing nhảy chỗ 2 lần, móc cẩu nhảy tới xe goòng, màn hình nháy đôi lúc cầu nổ. Còn lại là đèn bật tắt, vệt nổ, bóng thoại |
| Tua | 60 mốc ngẫu nhiên giống hệt khi phát xuôi |
| Tiếng cả phim | −15,7 LUFS, đỉnh −0,8 dB |
| Phát, dừng, tua khi đang phát | đúng, thử cả trên bản Vercel (L7 và MAX) |
| JSON | nạp, lưu, về bản gốc, báo sai cú pháp: đúng |
| QR | đọc được bằng máy, chỉ 1 lần (khoảng 1:08–1:18), về https://www.youtube.com/@CountriesByKai |
| Quốc gia | 25/25 có mặt và có thoại, mỗi bạn 6–14 kiểu việc |
| Xuất 25 giây 1080p60 | 2 đoạn (L9 và MAX): mỗi đoạn 1.500/1.500 khung, có tiếng, lệch tiếng 0 ms ở 3 mốc, giải mã hết |
| Short 11 giây | 1080×1920, 60 FPS, 660/660 khung, có tiếng; không lộ MAX, trùm, kết |
| Chạy dài | vẽ suốt phim 2 lượt ở 1080p: ảnh giữ trong bộ nhớ 117–145 MB, không tích lũy; bộ nhớ code 4–7 MB; cả trình duyệt 1.013–1.076 MB |
| RAM lúc xuất | tổng các tiến trình Chrome cao nhất khoảng 1,9 GB (máy không card đồ hoạ) |
| 10 trang tập khác | mở được, không lỗi; mã của các trang đó không đổi |

Chưa thử: xuất cả tập 12 phút 26; máy Windows (card đồ hoạ thật, tiếng AAC, cửa sổ lưu file thật); hủy giữa chừng và ổ đầy trên trang này (dùng chung bộ xuất đã thử ở EP10).
