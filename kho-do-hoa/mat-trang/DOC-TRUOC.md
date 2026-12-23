# Tập Mặt Trăng: bản chuyển động thật

- `film0.js`: phim gốc (GPT làm), giữ nguyên để so sánh.
- `real.js`: ánh sáng, khói, lửa, đạn, tia, cách zombie đi/chết, súng quay theo mục tiêu, boss uốn lượn, máy quay cầm tay.
- `mk.py`: ghép `film0.js` + `real.js` thành `src/moon/film.js`. Sửa hiệu ứng thì sửa `real.js` rồi chạy lại `mk.py`.
- `cutboss.py`: tách nền 4 boss từ bảng hình gốc trong `src/moon/sprites.bin` ra `src/moon/boss.webp`.
- `mrun.py`, `seq.py`, `sweep.py`: chụp khung hình và quét lỗi cả phim.

Mọi mốc bắn và mốc trúng giữ y bản gốc vì tiếng đã ghép sẵn theo các mốc đó.
Chỉ rocket, đạn nổ, địa chấn mới làm zombie nổ tung; súng thường thì ngã, lửa thì cháy, điện thì giật, băng thì đông rồi vỡ, axit thì chảy.
