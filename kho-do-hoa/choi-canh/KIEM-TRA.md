# Kiểm tra bản tre, mây, dây leo (26/12/2026, nhánh `choi-canh-tre`)

| Mục | Kết quả |
|---|---|
| Khớp tay chân 4 trùm, soi cả phim | 0 lỗi (`rig.py`) |
| Vẽ 1.682 khung trải đều cả phim ở 1080p | 0 lỗi (`sweep.py`) |
| Đứng hình | không có (`jump.py`) |
| Tua ngẫu nhiên 60 mốc so với phát tuần tự | khớp, chỉ lệch màu li ti ở mép nét (`seek.py`) |
| Xuất cả tập 1080p60 qua trang | 94,4 phút, 1.152,7 MB, 41.358/41.358 khung, 11:29, giải mã hết không lỗi |
| Tiếng so với bản gốc ở 5 mốc | lệch 0 ms |
| RAM trang trong lúc xuất | 589 MB ở phút 5, 836 MB ở phút 89, cao nhất 847 MB; GPU 113–119 MB |
| Hình lưu tạm trong phim | 143 → 151 MB, không phình |
| Short 11 giây | 1080x1920, 60 FPS, 660 khung, không có cảnh MAX |
| QR giữa phim và cuối phim | đọc ra kênh @CountriesByKai |
| Hủy, đầy ổ, card đồ họa lỗi, bộ nén đứng | báo đúng, tự chuyển chế độ an toàn |
| JSON: nạp, sai cú pháp, lưu, mở, về gốc | đạt |

Chưa thử: máy Windows của Hải. Máy thử không có AAC nên tiếng trong file thử là Opus.
