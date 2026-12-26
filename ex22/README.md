# Bài 22 — Chuyển đổi giao diện Sáng / Tối
Bài thực hành môn CSE122 mình làm để minh họa đổi Light/Dark Theme bằng CSS Variables và JS.
## Cấu trúc thư mục
- `ex22/index.html`: khung trang, nút gạt và 3 thẻ giải thích[cite: 1, 2, 3].
- `ex22/css/style.css`: khai báo biến `:root`, ghi đè `body.toi` và `transition`[cite: 1, 2, 3].
- `ex22/js/script.js`: bắt click đổi class `toi` và cập nhật trạng thái[cite: 1, 2, 3].
## Ví dụ khối lệnh
```css
:root { --nen: #ffffff; --chu: #0f172a; --the: #f1f5f9; --vien: #e2e8f0; --nhan: #2563eb; }
body.toi { --nen: #0f172a; --chu: #e2e8f0; --the: #1e293b; --vien: #334155; --nhan: #38bdf8; }
