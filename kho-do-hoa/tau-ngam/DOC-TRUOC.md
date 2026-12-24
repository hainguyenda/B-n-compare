# Tập Tàu ngầm: 25 Countries Build a ZOMBIE SUBMARINE

Trang: `src/survival-submarine.html`, phim: `src/submarine/film.js`. Đang ở nhánh `tau-ngam-preview`, CHƯA vào `main`, chưa có trong menu Mùa 1 (chờ anh Hải duyệt).

- 11:27, mở đầu 12 giây + 15 level + màn kết. Hình vẽ bằng code, sprite zombie dùng lại kho cũ, phủ màu nước.
- 4 trùm mới: Pincher (cua ở trong nồi hơi), Madame Glow (cá câu đèn), Old Brass (thợ lặn khổng lồ), Moby Dread (cá voi xương).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc và hiệu ứng có sẵn trong app.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Mạch truyện
Lon thiếc một người (1) → vòm kính, đèn pha (2) → hai khoang, cửa kín (3) → cua kẹp đuôi, động cơ đuôi (4) → rừng tảo, bếp và đài quan sát (5) → bãi mìn, ngư lôi (6) → zombie bám kính, sóng bong bóng, tàu con (7) → Madame Glow cắn thủng đuôi, 4 người qua cửa kín, 4 người kẹt (8) → tàu con cứu đủ 4 rồi mới bỏ hai khoang hỏng (9) → phòng y tế, vườn oxy (10) → bão sứa, phòng cuộn điện (11) → Old Brass, khoang lao móc (12) → hạm đội ma ép hai bên, lò phản ứng, phòng bản đồ (13) → quá sâu, bộ xương mở mắt (14) → bị cá voi xương nuốt, tắt hẳn phòng bản đồ để đủ điện kéo tim ra (MAX).
Hai khoang đuôi mất ở level 9 không quay lại; bức tường đỏ ở đuôi là dấu vết. Phòng bản đồ tắt ở MAX thì tối tới hết phim.

## Khớp tay (`rig.js`, `crew.js`), luật cho mọi tập
- Boss: vẽ tay chân bằng `limb(...)`, bàn tay ở `e[2],e[3]` xoay theo `e.a`; đưa tay bằng `swing(...)`.
- Countryball: `handsAt()` nối mọi lần đổi việc trong 0,62 giây, tay đi vòng quanh quả bóng. Thêm việc mới thì khai trong `HOLD`, thêm chỗ đứng thì khai trong `PLACE`.
- Sửa xong chạy `python3 rig.py`: soi mọi khớp boss và tay countryball 30 lần mỗi giây cả phim, phải ra `PROBLEMS 0`.

## Mở đầu (`hook.js`)
Hai cảnh căng thật không có boss (4,1 giây) → LEVEL 1 ? → LEVEL 10 ? → LEVEL 14 ? bóng đen → LEVEL MAX ? chỉ mắt mở trong tối.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/submarine/` và `moonref.js` (là `src/moon/film.js`).
2. `python3 build.py` ghép thành `film.js`. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py`.

## File
- `world.js` biển · `crew.js` tay, việc làm, zombie bơi · `sub.js` khoang, vỏ tàu, tàu con · `boss.js` 4 boss · `parts.js` đồ vật
- `story.js` mở đầu, level 1–5 · `story2.js` trong vòm kính, 6–8 · `story3.js` 9–13 · `story4.js` 14, MAX, màn kết · `play.js` máy phim

## Kiểm tra
`rig.py` khớp · `sweep.py` lỗi cả phim · `jump.py` giật, đứng hình · `crew.py` đếm quốc gia · `sheet.py` ảnh nhiều khung · `page.py` trang và JSON · `exp.py clip 0`, `exp.py short 0` xuất thử

Hai góc trái và phải màn kết (từ 11:11) để trống cho end screen của YouTube.
