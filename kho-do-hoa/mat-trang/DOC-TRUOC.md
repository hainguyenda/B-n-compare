# Tập Mặt Trăng: bản chuyển động thật

- `film0.js`: phim gốc (GPT làm), giữ nguyên để so sánh.
- `real.js`: ánh sáng, khói, lửa, đạn, tia, cách zombie đi/chết, súng quay theo mục tiêu, boss uốn lượn, máy quay cầm tay.
- `mk.py`: ghép `film0.js` + `real.js` thành `src/moon/film.js`. Sửa hiệu ứng thì sửa `real.js` rồi chạy lại `mk.py`.
- `cutboss.py`: tách nền 4 boss từ bảng hình gốc trong `src/moon/sprites.bin` ra `src/moon/boss.webp`.
- `mrun.py`, `seq.py`, `sweep.py`: chụp khung hình và quét lỗi cả phim.

Mọi mốc bắn và mốc trúng giữ y bản gốc vì tiếng đã ghép sẵn theo các mốc đó.
Chỉ rocket, đạn nổ, địa chấn mới làm zombie nổ tung; súng thường thì ngã, lửa thì cháy, điện thì giật, băng thì đông rồi vỡ, axit thì chảy.

## Bản dựng lại pháo đài (23/12/2026)
- `film1.js` = phim trước khi dựng lại. `fort.js` = pháo đài (lô cốt, tháp, tường, hầm, lịch xây từng level), `flow.js` = đàn zombie, thẻ LEVEL, bảng giới thiệu công trình, màu trời.
- Dựng phim: `python3 mk2.py` → `src/moon/film.js`. Sửa pháo đài thì sửa `fort.js`/`flow.js`, không sửa thẳng `film.js`.
- Đổi thời lượng level: sửa `secs`/`NEWS`, cập nhật `TIMES` trong `mrun.py`, `times` trong `survival-moon.html`, chạy lại `kb.py` (số zombie cộng dồn), `ev2.py` + `score2.py` (âm thanh khớp hình) rồi chia file nhạc thành `score-00..03`.
- Tiếng level 1–13 làm từ sự kiện trong phim; mở đầu, level 14, 15 và đoạn kết giữ nhạc cũ.
