# Bài 22 — Chuyển đổi giao diện Sáng / Tối
Bài thực hành môn CSE122 minh họa kỹ thuật chuyển đổi Light/Dark Theme bằng CSS Variables và JavaScript.
## Cấu trúc thư mục
- `ex22/index.html`: Trang giao diện chính gồm thanh đầu trang, nút gạt và 3 thẻ thông tin.
- `ex22/css/style.css`: Khai báo biến CSS tại `:root`, ghi đè trên `body.toi` và hiệu ứng `transition`.
- `ex22/js/script.js`: Xử lý sự kiện bấm nút gạt, cập nhật `aria-pressed` và dòng trạng thái.
## Bảng màu sử dụng
- Chế độ Sáng (`:root`): nền `#ffffff`, chữ `#0f172a`, thẻ `#f1f5f9`, viền `#e2e8f0`, nhấn `#2563eb`.
- Chế độ Tối (`body.toi`): nền `#0f172a`, chữ `#e2e8f0`, thẻ `#1e293b`, viền `#334155`, nhấn `#38bdf8`.
## Thành phần giao diện
- Nút gạt `.cong-gat`: kích thước `64px x 32px`, bo tròn `999px`, chấm tròn trượt bằng `::after`.
- Thẻ nội dung `.the`: bo góc `10px`, `padding: 18px 20px`, chuyển màu mượt theo biến.
## Hướng dẫn chạy
1. Mở thư mục `ex22` trong repository `cse122-2551261096`.
2. Mở trực tiếp `ex22/index.html` bằng trình duyệt hoặc chạy qua Live Server.
3. Bấm nút gạt ở góc trên bên phải để kiểm tra chế độ Sáng/Tối và trạng thái cuối trang.
## Ghi chú
- Không sử dụng hình ảnh ngoài và tuân thủ quy tắc đặt tên tiếng Anh chữ thường cho thư mục/tệp.
