# Tập Chòi canh: 25 Countries Build a ZOMBIE WATCHTOWER

Trang trên app: `src/survival-tower.html`, phim: `src/tower/film.js`. Bản đầu lên app chính (`main`) ngày 24/12/2026.

**Bản vẽ lại tre, mây, dây leo (26/12/2026) nằm ở nhánh `choi-canh-tre`, chờ Hải duyệt mới gộp.** Giữ nguyên câu chuyện, mốc thời gian, tiếng, mở đầu và boss; chỉ đổi hình.

- 11:29, mở đầu 12 giây + 15 level + màn kết. Hình vẽ bằng code, chỉ sprite zombie và chim dùng chung với tập khác. Không còn sprite vũ khí nào.
- 4 trùm mới: Timberjaw (hải ly gặm tháp), Old Knuckles (khỉ giật cầu), Lanky Jack (cà kheo), The Hollow Tower (tháp ma ghép từ các chòi đã sập).
- Tiếng: không soạn hay thu thêm gì. `sound.py` xếp lại nhạc nền tập Hầm ngầm, Tàu chiến và hiệu ứng có sẵn (kể cả của tập Noel) theo mốc thời gian phim này.
- Lời thoại, tên level, bảng chữ: sửa bằng JSON ngay trên trang (`getScript`/`setScript`).

## Khớp tay chân boss (`rig.js`), dùng lại cho mọi tập
- Vẽ tay chân bằng `limb(vai x,y, bàn tay x,y, dài 1, dài 2, [hướng khuỷu], [rộng vai, khuỷu, cổ tay], màu)`; vẽ bàn tay ở `e[2],e[3]` xoay theo `e.a`. Bàn chân thêm `{leg:1}`.
- Đưa tay từ chỗ này sang chỗ khác bằng `swing(vai, từ, đến, k)`, đừng `mix` thẳng qua vai. Đổi tư thế phải có ít nhất 0,3 giây chuyển.
- Sửa boss hay kịch bản xong thì chạy `python3 rig.py`: nó soi từng khớp 30 lần mỗi giây trong cả phim, phải ra `PROBLEMS 0` mới giao.

## Mở đầu (`hook.js`), một mô típ cho mọi tập
Khoảng 4 giây cảnh căng thật, không có boss → LEVEL 1 ? → LEVEL 10 ? → LEVEL 14 ? chỉ là bóng đen → LEVEL MAX ? tối đen, chỉ mở mắt. Không để lộ boss trong mở đầu.

## Bộ hình tre (chỉ của tập này, đừng chép sang tập khác)
- `canh.js` trời, núi đá vôi, rừng tre, chòi xa, đèn trời (`skyLanterns`, bật bằng `lan:t=>0..1` trong level)
- `tre.js` chất liệu tre, mây, dây leo, phên đan; `SHAPE` là 15 dáng khoang (tổ chim, chuông, vỏ hạt, vại, giỏ, quả bí...), không khoang nào vuông
- `phong.js` 16 phòng, mỗi phòng một dáng và một cách sắp đồ
- `thap.js` thân cây, sàn tre, chòi lá, nón, cầu mây, đèn cú mèo, xe đan, khinh khí cầu
- `dao-cu.js` đạo cụ hư cấu: đàn T'rưng, chiêng, giá chim én giấy, chuồn chuồn tre, đèn sao, diều chim cắt. Chỉ là hình hoạt hình, không mô phỏng vũ khí thật.
- Xuất phim dùng `src/tower/export.js`, bản sao riêng của bộ xuất an toàn (nhánh `sua-xuat-video`); khai báo `export=` trong `tools/giao-dien.py`. Tập khác không đổi.
- Teaser Short 11 giây: đoạn kêu gọi cuối dùng lại cảnh tháp đang sập, không dùng con mắt của trùm MAX.

## Dựng lại
1. Chép thư mục này ra ngoài repo, chép thêm `a/`, `f/`, `fl/` từ `src/tower/`.
2. `python3 build.py` ghép các file `.js` thành `film.js`.
3. Đổi mốc thời gian, súng hay boss thì chạy `python3 sound.py` để xếp lại tiếng, ra `am-thanh.m4a`.

## File
- `world.js` đất, vực · `fort.js` ba tháp, khung chính · `cast.js` quốc gia, zombie · `boss.js` 4 boss
- `story.js` mở đầu, level 1–5 · `story2.js` 6–10 · `story3.js` 11–14 · `story4.js` MAX và màn kết · `play.js` máy phim, bảng LEVEL, thoại, JSON

## Kiểm tra
- `still.py ra.jpg cột rộng L:giây ...` ảnh nhiều khung · `seek.py` tua ngẫu nhiên so với phát tuần tự · `film2mp4.py` clip thử · `cov.py` ảnh bìa
- `rig.py` bắt lỗi khớp boss · `crop.py` phóng to khớp
- `sweep.py` quét lỗi cả phim · `jump.py` tìm chỗ giật, đứng hình · `sheet.py out.jpg cột rộng L4:24 ...` ảnh nhiều khung
- `page.py` thử trang, JSON, phát · `exp.py clip 346.4` và `exp.py short 0` xuất thử MP4 · `perf2.py` so tốc độ vẽ với tập Noel

Hai góc trái và phải giữa màn kết (từ 11:17) để trống cho end screen của YouTube.
