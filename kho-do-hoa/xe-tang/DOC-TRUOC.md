# Zombie Tank (bản thử M1): đọc trước khi sửa
- Nhánh `tank-preview`. CHƯA lên app chính. Trang `src/survival-tank.html`, phim `src/tank/film.js` (ghép bằng `build.py`, đừng sửa thẳng film.js).
- Bản thử 26,2 giây, 3 cảnh: Level 1 ONE FREE CART, Level 8 HOOKJAW, Level MAX THE CART COLOSSUS. Đề cương 15 level ở `DE-CUONG.md`.
- `world.js` đường, trời, MEGA MART, bãi xe kéo, bãi phế liệu · `tank.js` xe đẩy và 2 đời xe tăng (L8, MAX) · `zed.js` zombie · `boss.js` Hookjaw, Cart Colossus (vẽ kiểu cel của `cel.js`, chép từ tập Hầm mỏ: viền mực dày, ba tông) · `story.js` ba cảnh · `play.js` HUD biển báo đường, thẻ level, bong bóng.
- Mọi đạo cụ là đồ gia dụng hoạt hình (máy thổi lá, lưỡi ủi bằng xẻng tuyết, phao bơi, lốp xe, băng keo). Không có vũ khí thật.
- Luật: zombie chỉ ngã khi có thứ chạm vào (xe đẩy, luồng thổi, lưỡi ủi). `node events.js ../../src/tank/film.js causes` in ra mốc và nguyên nhân.
- Manh mối: đồng xu mở khoá xe đẩy ở L1 vẫn nằm trong ổ khoá; ở MAX nó mở ổ khoá chính trên ngực Cart Colossus.
- Máy chủ không có Chrome: vẽ thử và xuất clip bằng Node + @napi-rs/canvas (`render.js`, `events.js`, `jsontest.js`, để trong /home/claude/tools cùng node_modules). Tiếng: `sound.py` dùng các hàm tạo tiếng của `kho-do-hoa/audio.py`, không thu thêm gì.
- Chưa có: mở đầu 12 giây, 12 level còn lại, màn kết, QR, Short.
