# Kho đồ hoạ Country Survival (bản vẽ tay)

Bộ hình dùng cho tập **Hầm ngầm** (12 level, 4 boss) và dùng lại được cho các tập sau.
Hình do Gemini (Nano Banana 3) vẽ trên tài khoản Gemini Pro của anh Hải; cắt, ráp khớp, cử động, trận đánh, chữ, âm thanh và xuất phim làm bằng code trong thư mục này.

- `tong-hop-do-hoa.jpg`: xem nhanh mọi bộ phận đã cắt, kèm tên dùng trong code.
- `tong-hop-nen.jpg`: 4 nền: có hầm, đất trống ban ngày, đêm, bão.

## Trong thư mục có gì

| Chỗ | Là gì |
|---|---|
| `hinh/` | Tấm gốc từ Gemini, đã xoá dấu ngôi sao. `plate` nền có hầm, `day` `night` `storm` đất trống cùng góc máy, `boss` Vua hầm, `zombies` zombie đi bộ, `zom` zombie đặc biệt, `arm` vũ khí, `fx` súng và hiệu ứng nổ, `worm` `exc` `spid` 3 boss còn lại, `silo_empty` hầm tên lửa trống |
| `p/` | Từng bộ phận đã cắt, nền trong suốt. `p/meta.json` ghi vị trí mỗi bộ phận trên tấm gốc (để ráp khớp), `_ax` là điểm chân của zombie |
| `fl/` | Cờ 25 nước (SVG) |
| `*.woff2` | Phông Anton và Barlow Condensed cho chữ trên màn hình |
| `cut.py` | Tách nền trong suốt từ cặp ảnh nền đen và nền trắng, cắt bộ phận, tách công trình ra khỏi nền |
| `star.py` | Xoá dấu ngôi sao Gemini mà không làm nhoè hình bên dưới |
| `boss.js` | Ráp Vua hầm từ 9 bộ phận, có khớp gối tính tự động |
| `film.js` | Cả phim: căn cứ lớn dần, mô phỏng trận đánh, 4 boss, máy quay, chữ, hook, kết |
| `audio.py` | Toàn bộ âm thanh và nhạc bằng code, khớp mốc với hình |
| `render.py` `shot.py` `scan.py` `run.py` | Xuất phim, chụp thử khung, quét lỗi toàn phim |

Chạy: `python3 cut.py` (tạo `p/` và các nền `bg_*`), `python3 audio.py`, rồi `python3 render.py 0 <số khung> v.mp4` và ghép tiếng bằng ffmpeg. Phim 11 phút 35 giây xuất mất khoảng 30 phút khi chia hai nửa chạy song song.

## Phong cách (giữ nguyên cho mọi tập)

- Vẽ tay 2D kiểu game cao cấp, nhìn ngang, viền đen **mảnh**, không viền dày kiểu sticker.
- Chất liệu bẩn và cũ: bê tông nứt, sắt rỉ, đinh tán, sơn tróc, vết dầu. Không bóng như nhựa.
- Ánh sáng từ trên bên trái, bóng đổ sâu.
- **Bóng quốc gia nhỏ, căn cứ to**: bóng bán kính khoảng 10 trên khung 1344 × 756, boss cao gấp 3 cổng.
- Bóng quốc gia và cờ do code vẽ, không nhờ Gemini (Gemini vẽ cờ sai).
- Mỗi phòng một kiểu khác nhau, có người ở.

## Cách lấy hình từ Gemini cho sạch

1. Vào gemini.google.com, bấm **Tạo hình ảnh** (Nano Banana 3), tải hình mẫu lên nếu cần giữ đúng nét.
2. Yêu cầu **nền trong suốt** và **lưới đều, có khoảng trống rộng giữa các món**.
3. Thêm câu "Leave the bottom right corner empty" để ngôi sao rơi vào ô trống.
4. Lấy hình trên trang hai lần, một lần trên nền đen và một lần trên nền trắng, rồi dùng `cut.py` để có nền trong suốt chuẩn.
5. Còn sót ngôi sao thì chạy `star.py`.
6. Cần nhiều hình cùng lúc thì mở 2 thẻ Gemini, mỗi thẻ một yêu cầu.

## Prompt đã chạy tốt

**Khung mẫu (đặt phong cách cho cả tập)**, gửi kèm một bản phác bố cục:

```text
Use the attached picture only as a rough layout sketch. Repaint it as one finished 16:9 gameplay frame from a premium 2D side-view survival war game, at the quality of a professional game art team. Keep the layout: [mô tả bố cục]. SCALE: the countryballs and zombies are tiny, the base is huge and packed with detail, the boss is three times taller than the gatehouse. MATERIALS: cracked poured concrete, rusted steel beams, rivets, chipped paint, stains, dust, cables and pipes. Every room is different and lived-in. Warm lamps with real light falloff and deep shadows inside rooms. Thick volumetric smoke, sparks, tracer fire. Bright dramatic afternoon sky with sculpted clouds and hazy ruined skyline. LINES: thin dark outlines only, no thick sticker outlines. No glossy plastic toy look, no cute proportions, no empty flat areas. Countryballs are plain round balls with flag colours and two white eyes, no arms, no legs, no mouth. No text, no interface, no watermark.
```

**Nền sạch** (xoá nhân vật khỏi khung mẫu):

```text
Edit this picture into a clean background plate, 16:9, exactly the same camera, layout, rooms, colours and painted style. Remove: the boss, all zombies, all bats, all countryballs, the energy dome, the turret on top of the gatehouse (keep its concrete base), all shots, sparks, explosions, flames and steam. Keep: the base and every room with furniture and lamps, the tunnels now empty, watchtower, barbed wire, ruined skyline, clouds and soil. Paint sky and skyline where the boss stood. No text.
```

**Đất trống cùng góc máy** (để căn cứ mọc dần), rồi đổi giờ trong cùng cuộc chat:

```text
Edit this picture: show the same place before anything was built. Same camera, same horizon line, same sky, clouds, ruined skyline, same grass line at the same height, same painted style, 16:9. Remove the whole base, all rooms, shafts, pipes, tunnels and lamps, the gatehouse, the watchtower and fences. Fill everything below the grass with solid untouched earth: layered brown soil, roots, rocks and a few bones. No text.
```

```text
Edit the untouched land picture you just made: change only the time of day to deep night. Keep the same camera, grass line, skyline shapes and soil exactly in place. Dark blue night sky with a large pale full moon on the left, stars, thin moonlit clouds, the ruined skyline in cold blue silhouette with a few orange fires. No text.
```

```text
Edit the first untouched land picture again: change only the weather to a violent green-grey thunderstorm in daytime. Keep the same camera, grass line, skyline shapes and soil exactly in place. No rain streaks, no lightning bolts, no text.
```

**Zombie đi bộ** (6 bước một vòng):

```text
Match the painted style of the zombies in this picture. Make a game sprite sheet of zombies walking, transparent background PNG, 16:9, pure side view, all facing left. Grid of 3 rows and 6 columns, evenly spaced, nothing overlapping, same size, feet on the same line in each row. Row 1: [kiểu 1]. Row 2: [kiểu 2]. Row 3: [kiểu 3]. The 6 columns are 6 consecutive frames of one shuffling walk cycle with clearly different leg positions: contact, down, passing, up, opposite contact, opposite passing. Arms reaching forward. Rotten green skin, grime, strong light from the upper left, thin dark outline. No text, no ground, no shadows.
```

**Zombie đặc biệt, vũ khí, hiệu ứng**: cùng một mẫu, chỉ đổi danh sách món:

```text
Create an image. Same painted style. A game asset sheet, transparent background PNG, 16:9, tidy grid of 4 columns and 3 rows, each item separate with wide gaps, nothing overlapping or cropped, side view, every weapon pointing right [hoặc: all facing left]. Row 1: ... Row 2: ... Row 3: ...; the last cell completely empty. Rust, dents, grime. No text, no characters.
```

Hiệu ứng nổ đã dùng: hàng 2 là bốn bước của một vụ nổ (chớp sáng, cầu lửa, lửa chuyển khói đen, khói tan), hàng 3 là khói xám, khói đen, đất bắn lên, đống bê tông vỡ.

**Boss tách bộ phận** (để cho cử động):

```text
Create an image. Same painted style. An animation parts sheet of one boss: [mô tả boss], transparent background PNG, 16:9, side view facing left, separate pieces with wide gaps, nothing overlapping or cropped, no duplicates. Pieces: 1) ... 2) ... Paint the hidden joint ends fully so each piece can rotate. Leave the bottom right corner empty. Grime, rust, strong light from the upper left. No text, no ground.
```

Cách chia bộ phận đã dùng:
- Người khổng lồ: đầu không hàm, hàm dưới, thân, cánh tay trên, cẳng tay có vuốt, cẳng tay có mũi khoan, đùi, cẳng chân có giày.
- Sâu: đầu không hàm, hàm, 2 kiểu đốt thân, đuôi, ụ đất.
- Máy: thân có đầu lâu, bánh xích, cần 1, cần 2, gầu, lưỡi cưa.
- Nhện: thân không chân, bụng, đốt chân trên, đốt chân dưới, nhện con, trứng.

## Bài học

- **Bóng quốc gia phải bận rộn (anh Hải góp ý tập Hầm ngầm):** mỗi nước có một việc riêng và làm nó suốt trận: chạy thang lên xuống, vác đạn từ kho lên súng, sửa chỗ bị đập, chữa người bị thương, nạp điện. Tập Hầm ngầm bản đầu gần như mọi bóng dưới hầm đứng im, nên thua tập Máy bay.

- Hình đẹp chỉ thành phim đẹp khi ráp khớp kỹ. Boss nào cũng cần lúc đi, lúc đánh, lúc bị trúng đạn và lúc chết.
- Zombie chết phải do súng bắn trúng thật, bộ đếm lấy từ mô phỏng, không bịa số.
- Hook cắt từ cảnh thật trong phim.
- Mỗi level phải thấy căn cứ đổi: phòng mới, súng mới, hoặc đường hầm mới.
- Hình gốc chỉ rộng 1344 điểm, cảnh cận hơi mềm. Lần sau thử xin Gemini bản lớn hơn.
