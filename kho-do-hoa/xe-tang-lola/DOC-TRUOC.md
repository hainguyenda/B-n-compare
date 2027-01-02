# Zombie Tank (LOLA): đọc trước khi sửa
- Nhánh `tank-quan-su-preview`. Bản thử M1, CHƯA lên app chính, chờ anh Hải duyệt. Trang `src/survival-lola.html`, phim `src/lola/film.js`.
- Nhánh `tank-preview` là bản khác (xe đẩy siêu thị, 01/01/2027), anh Hải đã chọn hướng quân sự này. Đừng trộn hai bản.
- `build.py` ghép các file ở đây thành `film.js`. Sửa ở đây, đừng sửa thẳng film.js.
- `kit.js` màu, thẻ SCRAP, bụi bùn, `crew()` vẽ một bạn; `hats.js` mũ; `zed.js` 5 loại zombie (lính, đầu bếp, truyền tin, lốp xe, đánh trống), tay chân bằng `limb` của rig.js; `land.js` bãi phế liệu, đồng lầy, sa mạc muối; `tank.js` xe ba đời (`lola`, `tankMid`, `tankMax`), xích `track`; `boss.js` The Sinker, The Scrapper; `story.js` ba cảnh; `play.js` bảng, thoại, JSON.
- Mọi thứ là hàm của giây t, không lưu trạng thái: tua tới đâu vẽ đúng tới đó. `ROLL` là quãng xích đã chạy, mắt xích chạm đất phải đứng yên so với đất.
- LOLA luôn giữ: mắt phải sáng, mắt trái dán băng, cửa đỏ, mũi móp, hoa hồng trong nòng. Từ L8 mất đài quan sát; từ L9 có ngón cái đá và miếng thép vá ở đuôi.
- Level 8 có `warp`: đoạn bàn nhau chạy chậm lại để kịp đọc thoại; giờ trong `lines` là giây thật của level, giờ trong các hàm là giây truyện.
- Kiểm: `sweep.py` (lỗi, NaN, tua, nguyên nhân zombie ngã), `still.py` (chụp khung), `sound.py` (tiếng, lấy từ kho âm thanh có sẵn của app).
