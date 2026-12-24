# Hình gốc Gemini của tập Tàu chiến

Các tấm `.webp` ở đây là hình gốc 2720×1530, nền phẳng xanh lá (vua thuỷ quái) hoặc hồng tím (rắn, vũ khí). `gem_art.py` cắt chúng thành hình rời trong `../p/` và ghi toạ độ khớp vào `../p/gem.json`. Script đọc file `.png` cùng tên, nên đổi lại sang `.png` trước khi chạy.

| Hình | Dùng cho |
|---|---|
| `king_full` | Bản thiết kế đầy đủ của KING OF THE DROWNED, cũng là nguồn cái đầu râu ngắn (`head_short`) |
| `king_body`, `king_arm`, `king_tent` | Thân, tay trên, cẳng tay xoè, cẳng tay nắm, một xúc tu dài |
| `king_head` | Đầu với bộ râu dài (chưa dùng, hợp làm thumbnail) |
| `snake_head`, `snake_body` | Đầu, hàm dưới và đoạn thân lặp được của COILGRAVE |
| `weap1`, `weap2` | 8 vũ khí, mỗi món tách súng và chân đế |
| `ship5_K`, `ship5_W` | Pháo đài nổi chụp trên nền đen và nền trắng để tách nền trong suốt |

## Cách xin hình cho đẹp và dễ ráp

1. Xin **bản thiết kế đầy đủ** trước, chốt đẹp rồi mới xin từng bộ phận trong cùng đoạn chat ("PART A: only the torso, exactly the same as in your first design..."). Gemini giữ nguyên nét, màu và cả toạ độ nên ráp lại khớp.
2. Nền phẳng một màu không có trong nhân vật: nhân vật xanh thì nền `#FF00FF`, nhân vật tím hồng thì nền `#00FF00`. Tách sạch hơn nền trong suốt.
3. Bấm chọn 16:9 và 2K trong khung Gemini, viết trong prompt không đủ.
4. Hình chưa khớp nhau thì mở chat mới, đính kèm phần đã đẹp làm mẫu và viết "by the same artist, with the same finish as the head".
5. Thân dài thì xin một đoạn thẳng chạy hết chiều ngang, hai đầu khớp nhau, rồi uốn theo đường cong bằng code.
6. Vũ khí xin hai hàng: hàng trên chỉ có súng với khoen xoay, hàng dưới chỉ có chân đế có lỗ trục.

## Prompt đã dùng

Vua thuỷ quái, từng phần:

```text
PART B: only his head with the full beard of tentacles, exactly the same face as in your first design, strict front view, furious, mouth wide open, golden crown and spikes, glowing orange eyes, as large as possible in the picture and completely inside it. No shoulders, no neck, no chest, no body. The same completely flat pure green #00FF00 background, nothing else in the picture. No text, no watermark. 16:9.
```

```text
PART C: his arm as three separate pieces side by side, none touching each other, each piece perfectly straight and vertical, all at the same scale: (1) left: only the upper arm...; (2) middle: the forearm with the hand in one piece, elbow end at the top, huge open hand at the bottom...; (3) right: the same forearm with the hand clenched as if gripping a thick rail...
```

Thân rắn, có đính kèm cái đầu làm mẫu:

```text
The attached picture shows the head and the lower jaw of a giant undead sea serpent from my game. Paint a piece of the BODY of exactly this same creature, by the same artist, with the same finish as the head... a long thick cylinder in strict side view, perfectly straight and horizontal, running across the whole picture from the left edge to the right edge, the same thickness everywhere... The left end and the right end match each other so the piece can repeat like wallpaper. Background: one completely flat pure magenta #FF00FF. No head, no tail, no text, no watermark.
```

Vũ khí:

```text
Paint a sprite sheet of four original deck weapons for an old patched-up warship, each one split into two separate parts for animation, in a tidy grid of 4 columns and 2 rows, strict side view, every gun pointing exactly horizontally to the RIGHT. TOP ROW, only the turning gun part without any stand: ... BOTTOM ROW, directly under each gun, only its empty stand: a sturdy low deck mount in rusty steel and brass with bolts, gears and a round pivot joint at the top centre...
```

## Tay vua thuỷ quái (sửa 24/12/2026)

- `python3 tay_lien.py ../p ../p` ghép `kg_up` với `kg_open` / `kg_fist` thành hai cánh tay liền da `kg_arm_o` (tay xoè) và `kg_arm_f` (nắm đấm), vai ở trên, bàn tay ở dưới. Phim chỉ dùng hai hình này.
- `skinArm()` trong `boss.js` đặt cánh tay theo vai, khuỷu, cổ tay. Xương giữ nguyên độ dài, chỉ da quanh khuỷu cong. `kingHands()` là danh sách tư thế, tay vung quanh vai.
- Sửa xong chạy `python3 khop_king.py` (30 lần mỗi giây, Level 13 và 14), phải ra `PROBLEMS 0`.
