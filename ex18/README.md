# Bài 18: Bông điên điển & Danh sách ẩm thực 2 cột

Bài thực hành HTML5/CSS3 thuộc học phần **CSE122**, dựng giao diện bài viết *"Bông điên điển"* và hộp đặc sản *"Hương vị miền Nam"*.

## Cấu trúc thư mục
- `ex18/index.html`: Nội dung bài viết, ảnh minh họa và hộp `<aside>`.
- `ex18/css/style.css`: Định dạng Grid 2 cột (`2fr 1fr`), drop cap, màu sắc và `columns: 2`.
- `ex18/images/Diendien.jpg`: Hình ảnh bông điên điển bo góc `8px`.

## Kỹ thuật chính
- Tiêu đề dùng `#E65100` và `<span>` xuống dòng cỡ chữ nhỏ hơn.
- Đoạn đầu áp dụng `p:first-of-type::first-letter` phóng to tạo drop cap.
- Hộp `<aside>` có viền `2px solid #2E7032`, nền `#f4fbf4`, bo góc `8px`.
- Danh sách 7 món đặc sản chia 2 cột bằng `columns: 2` và `column-gap: 32px`.

## Cách chạy & nộp bài
1. Đặt đúng ảnh `images/Diendien.jpg` và mở `index.html` bằng trình duyệt để kiểm tra.
2. Đẩy thư mục `ex18/` lên repository `cse122-<mã sinh viên>` theo quy chuẩn môn.
