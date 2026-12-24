# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
Nâng cấp bài tập hiệu ứng ảnh từ IE Filter sang chuẩn CSS3 Filter, Transform và SVG.
## Cấu trúc thư mục
- `ex20/index.html`: Khung trưng bày, bộ lọc SVG `#song`, 13 nút điều khiển và JS đổi trạng thái.
- `ex20/css/style.css`: Định dạng khung `#1c2226`, chữ vàng ánh kim, transition và hiệu ứng.
- `ex20/images/hoahong.gif`: Ảnh nguồn gọi bằng đường dẫn tương đối.
## Hiệu ứng đã triển khai
- Mặc định chọn `Gray` (`grayscale(1)`), nút đang chọn sáng xanh `#2d6efd`.
- Hỗ trợ `Xray`, `Invert`, `FlipH` (`scaleX(-1)`), `FlipV` (`scaleY(-1)`).
- Hỗ trợ `Glow` (`drop-shadow` vàng), `Shadow`, `Bold Shadow`, `DropShadow`, `Blur(3px)`.
- Hỗ trợ `Wave` (`url(#song)` + `skewX(6deg)`), `Mask` (`contrast`/`brightness`), `Alpha` (`opacity(0.4)`).
## Quy chuẩn nộp bài
- Đặt đúng thư mục `ex20/`, tệp `index.html`, `css/style.css` và `images/hoahong.gif`.
- Không dùng tiếng Việt có dấu hoặc khoảng trắng trong tên thư mục/tệp.
## Cách chạy thử
- Chép `hoahong.gif` vào `ex20/images/` và mở `ex20/index.html` trên trình duyệt.
