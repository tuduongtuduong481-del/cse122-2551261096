Bài 13: Đồng hồ số điện tử thời gian thực

Đồng hồ LED 7 thanh (HH:MM:SS) dùng ảnh GIF và lời chào tự động theo giờ hệ thống.

Cấu trúc thư mục

index.html: Giao diện chính và nạp CSS/JS.

css/style.css: Định dạng khung đồng hồ (#000000, bo góc 8px) và lời chào (#ffffff, chữ #c62828).

js/script.js: Tách chữ số bằng Math.floor(n / 10) và n % 10, cập nhật mỗi giây qua setInterval.

images/: Chứa 00.gif–09.gif và haicham.gif.

Quy tắc lời chào

< 12 giờ: Chào buổi sáng!, 12–17 giờ: Chào buổi chiều!, >= 18 giờ: Chào buổi tối!.

Quy tắc nộp bài

Nộp trong repo cse122-<ma sinh vien>/ex13/ với tên tiếng Anh, chữ thường, nối gạch ngang, không dấu.

Nạp CSS qua <link rel="stylesheet" href="css/style.css"> và JS qua <script src="js/script.js
Cách chạy

Mở index.html bằng trình duyệt sau khi đảm bảo thư mục images/ đã có đủ ảnh.
