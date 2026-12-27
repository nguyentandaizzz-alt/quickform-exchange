# QuickForm Exchange

Trang giới thiệu và tải các plugin, panel, script đồ hoạ miễn phí cho Photoshop, Illustrator và After Effects.
Website tĩnh (HTML/CSS/JS thuần), song ngữ Tiếng Việt / English, sửa nội dung không cần build.

## Sửa nội dung

| File | Nội dung |
|---|---|
| `products.js` | Danh sách plugin (mục `en` = bản tiếng Anh) và thông tin thương hiệu, liên hệ |
| `content.js` | Chữ các trang con tiếng Việt: Giới thiệu, Cài đặt, FAQ, Liên hệ, Ủng hộ, Điều khoản |
| `content-en.js` | Bản tiếng Anh của các trang con |
| `i18n.js` | Chữ giao diện (nút, menu, nhãn) cho cả hai ngôn ngữ |
| `intro.js` | Animation logo trên banner (`QF_CONFIG`: tốc độ, thời gian lặp) |
| `downloads/` | File cài nhỏ của plugin (file lớn thì để ở GitHub Releases) |
| `img/` | Ảnh chụp màn hình của từng plugin |
| `guide-art.js` | Hình minh hoạ từng bước cài (SVG, tự đổi tên plugin và ngôn ngữ) |
| `assets/` | Logo, icon và màu thương hiệu QuickForm |

> Mỗi lần sửa file `.js` hoặc `.css`, đổi số sau `?v=` trong `index.html` để người xem nhận bản mới ngay.

## Link trang

Link gọn dạng `quickform.ap.vn/ten-app` (lấy từ `id` trong `products.js`), `/donate`, `/install/uxp`… Link cũ `#/p/ten-app` vẫn chạy.
Thêm app, đổi `id` hoặc sửa `index.html` xong thì chạy `node tools/tao-trang.mjs` để tạo lại file .html của từng trang.
Quên chạy thì link vẫn mở được nhờ `404.html`. Đừng sửa tay các file đó.

## Xem lượt truy cập và lượt tải

Cloudflare → Web analytics → `quickform.ap.vn`. Trang `/tai/ten-app` có bao nhiêu lượt xem là app đó có bấy nhiêu lượt bấm tải (bản Mac: `/tai/ten-app-mac`).

## Chạy thử trên máy

Mở `index.html` qua một web server tĩnh bất kỳ (ví dụ extension Live Server của VS Code).

---
© Develop Nguyen Tan Dai
