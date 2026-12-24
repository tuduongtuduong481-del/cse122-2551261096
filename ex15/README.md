# Bài 15: Máy tính bỏ túi (Calculator)
Ứng dụng máy tính bỏ túi đơn giản viết bằng HTML5, CSS Grid và JavaScript thuần.
## Cấu trúc thư mục
- `index.html`: Giao diện chính của máy tính.
- `css/style.css`: Định dạng vỏ máy, màn hình và lưới phím.
- `js/script.js`: Xử lý nhập liệu, tính toán an toàn và bàn phím.
## Thông số màn hình
- Vỏ máy: rộng `320px`, nền `#111827`, bo góc `16px`.
- Màn hình (`.man-hinh`): nền `#022c22`, chữ `#4ade80`, monospace, căn phải.
- Dòng `.phep-tinh` hiển thị biểu thức; `.ket-qua` cỡ `34px`.
## Bàn phím & màu sắc
- Lưới `.luoi-phim`: `repeat(4, 1fr)`, `gap: 9px`, phím `0` dùng `span 2`.
- Nhóm `.so`: `#25313f` | Nhóm `.op`: `#0d6efd`.
- Phím `C` (`.xoa`): `#dc2626` | Phím `=` (`.bang`): `#16a34a`.
## Tính năng
- Hỗ trợ chuột và bàn phím (`0-9`, `+`, `-`, `*`, `/`, `(`, `)`, `.`, `Enter`, `Backspace`, `Esc`).
- Kiểm tra cân bằng dấu ngoặc, chặn trùng dấu chấm thập phân và bắt lỗi phép tính.
## Cách chạy
- Mở trực tiếp `ex15/index.html` trên trình duyệt hoặc chạy bằng Live Server[cite: 1, 2, 3, 4].
