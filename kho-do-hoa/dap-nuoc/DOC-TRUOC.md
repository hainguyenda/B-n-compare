# Tập Đập nước: 25 Countries Build a ZOMBIE DAM

Trang: `src/survival-dam.html`, phim: `src/dam/film.js`. Đã lên app chính (`main`) và menu Mùa 1 ngày 25/12/2026.

- 11:39, mở đầu 12 giây + 15 level + màn kết. Thung lũng, hồ và con đập đều là nơi tưởng tượng kiểu hoạt hình.
- 4 trùm mới: Logjaw (cá sấu tưởng là khúc gỗ), Big Gulp (bồ nông zombie), Old Croaker (ếch khổng lồ), The Long Grin (kỳ giông mọc lại tay).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc và hiệu ứng có sẵn trong app.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Mạch truyện
Chòi câu một người của Ai Cập (1) → cửa nước quét đường (2) → sóng lớn, hành lang cao, lăn gỗ (3) → Logjaw gặm cửa nước, phòng máy (4) → mất điện, bếp (5) → cầu dây cứu Ý và Mexico (6) → hai bến, dạy luật đèn đỏ đèn xanh (7) → Big Gulp nuốt bốn bạn (8) → bát ớt, bốn bạn được nhả về (9) → lũ cuốn đường cũ (10) → Philippines kẹt trong phòng ngập, cuộn sét (11) → Old Croaker làm nứt tường (12) → mọi người lên cao, Thái Lan mắc cờ, hai đèn xanh mới thả nước, tầng dưới chìm (13) → lặn xuống nối cáp với máy cũ (14) → The Long Grin mọc lại tay, dụ nó tới đèn dưới nước rồi cho tầng đã chìm sáng lần cuối (MAX).
Tầng dưới chìm ở level 13 thì chìm và tối tới hết phim.

## Mực nước
`WLT`, `WRT` trong `horde.js` là mực hồ và mực nước thung lũng cuối mỗi level; level nào cần thì tự khai `wl`, `wr`, `inw`. Chạy `python3 water.py` để xem nước, số nước và đèn bến có nối liền giữa các level không.

## Khớp tay (`rig.js`, `crew.js`)
Giữ luật cũ: boss dùng `limb(...)`, Countryball dùng `handsAt()`. Sửa xong chạy `python3 rig.py`, phải ra `PROBLEMS 0`.

## Mở đầu (`hook.js`)
Hai cảnh căng thật không có boss (4 giây) → LEVEL 1 ? → LEVEL 10 ? → LEVEL 14 ? bóng đen → LEVEL MAX ? chỉ mắt mở trong tối.

## Đạo cụ (`cong-trinh.js`)
Kiểu công trình trên sông: bê tông bậc thang, đồng, đá ngọc, ống kính đo mực nước, hoa văn dòng nước. Hải ly đồng, dàn ống kính, cửa cống, xoáy nước trên bát đồng; bếp, trạm xá, phòng cột xoáy, xưởng, vườn; nhà gác đá mái đồng của Level 1; tường đập có thước nước chạy theo mực hồ thật.
Không dùng cá, vỏ sò, san hô (Tàu ngầm), tre (Chòi canh), đá dung nham (Núi lửa). Chỗ tay cầm giữ nguyên như bản cũ.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/dam/`.
2. `python3 build.py` ghép thành `film.js`. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py`.

## File
- `world.js` trời, thung lũng, nước, mưa · `dam.js` phòng, tường, bến, thuyền · `horde.js` zombie đi bộ, bơi, leo, bay · `boss.js` 4 boss
- `story.js` mở đầu, 1–3 · `story2.js` 4–6 · `story3.js` 7–9 · `story4.js` 10–12 · `story5.js` 13, 14, MAX, màn kết · `play.js` máy phim

## Kiểm tra
`rig.py` khớp · `sweep.py` lỗi cả phim · `jump.py` giật, đứng hình · `crew.py` đếm quốc gia · `late.py` ai tới muộn · `water.py` nước và đèn · `seek.py` tua · `sheet.py` ảnh nhiều khung · `page.py` trang và JSON · `exp.py clip 62`, `exp.py short 0` xuất thử
