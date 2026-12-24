# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas
Bài tập thực hành bố cục giao diện cổng thông tin sử dụng CSS Grid thay thế `<frameset>`[cite: 1, 2].
## Cấu trúc thư mục
- `ex21/index.html`: Khung giao diện chính gồm 4 vùng ngữ nghĩa[cite: 1, 3, 4].
- `ex21/css/style.css`: Định dạng Grid Areas, màu sắc, Flexbox nội bộ và responsive[cite: 1, 2, 3, 4].
- `ex21/images/`: Chứa `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`[cite: 1, 4].
## Bản đồ lưới (Grid Areas)
- Hàng 1: `"banner banner banner"` (nền `#C62828` kết hợp ảnh banner)[cite: 1, 2, 3].
- Hàng 2: `"menu main qc"` với kích thước cột `200px 1fr 160px`[cite: 2, 3].
- Menu trái dùng gradient `#C62828` -> `#8E0000` với 4 liên kết điều hướng[cite: 2, 3].
- Nội dung giữa có hộp `#FFE082` (`.hop-vang`) và khung nội dung (`.khung-nd`)[cite: 2, 3].
## Responsive di động
- Tại `@media (max-width: 768px)`, bố cục gộp về 1 cột theo thứ tự `banner`, `menu`, `main`, `qc`[cite: 1].
## Cách chạy & kiểm tra
- Mở trực tiếp `ex21/index.html` bằng trình duyệt hoặc Live Server.
- Kiểm tra đường dẫn ảnh tương đối `images/...` và file CSS `css/style.css`[cite: 4].
- Thu nhỏ khung hình để xác nhận chế độ 1 cột hoạt động đúng.
