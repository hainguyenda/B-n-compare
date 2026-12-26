# EP11 (bản thử) · Zombie Rescue Train

Trang: `src/survival-train.html`, phim: `src/train/film.js`. Nhánh `zombie-rescue-train-preview`, CHƯA lên app chính.

- 12:26: mở đầu 12,3 giây + 15 level + màn kết. Mọi thứ là đồ chơi hoạt hình tưởng tượng.
- 4 trùm: Stumpkin (gốc cây chạy bằng rễ, L4), Old Burrow (chuột chũi mũi sao, L8), Dustwing (bướm đêm mê đèn, L12), The Midnight Limited (đoàn tàu ma chạy bằng chân, MAX).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc và hiệu ứng có sẵn trong app.

## Mạch truyện
Xe goòng đuối sức trên dốc (1) → đầu máy ấm trà, còi hơi (2) → Ấn Độ u đầu nên có toa y tế, đổ xà phòng lên ray (3) → Stumpkin đòi ăn bánh, siro dính rễ (4) → hết củi, toa kho và chuyền gỗ (5) → cần kéo cứu Hàn Quốc dưới thác (6) → lạc trong sương, móc cẩu gạt ghi (7) → Old Burrow cắn đứt đuôi tàu, cú hắt hơi thổi toa đỏ về cầu gãy (8) → nối tay cứu Philippines, mất toa đỏ (9) → ấm trà cạn, lửa của nó nhóm đầu máy lớn (10) → zombie cũng dừng đèn đỏ (11) → Dustwing, cà phê, tháp nước (12) → đứt phanh, dù ga giường, bay mái toa kho (13) → hầm ngủ, rơi chảo (14) → The Midnight Limited vẫn là tàu nên phải dừng đèn đỏ; vỡ đèn thì Canada lấy lại xe goòng dụ nó vào cầu gãy (MAX) → ga Maple Haven, 25/25 (kết).
Toa bản đồ rách từ L8, vá bạt xanh tới hết phim. Toa kho mất mái từ L13. Toa đỏ mất hẳn ở L9.

## File
`land.js` cảnh núi, đường ray, cầu, hầm · `train.js` 3 đầu máy, 8 toa, cần kéo · `people.js` việc của từng bạn · `horde.js` zombie vector · `boss.js` 4 trùm · `story*.js` kịch bản · `hook.js` mở đầu · `play.js` máy chạy phim.
Phim không dùng ảnh zombie cũ: chỉ có cờ, phông chữ và code.

## Dựng lại
Chép thư mục ra ngoài repo cùng `f/`, `fl/` từ `src/train/`, chạy `python3 build.py`. Đổi mốc thời gian thì chạy `python3 sound.py`.
