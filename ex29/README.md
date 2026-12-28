# Bài 29: Bảng dữ liệu sinh viên & Phân trang

Trang "Bảng kết quả học tập" dùng Bootstrap 6.0.0-alpha.2: bảng điểm 5 sinh viên, huy hiệu trạng thái và thanh phân trang.

## Demo

Máy tính:

<img width="1920" height="1080" alt="Ảnh chụp màn hình (549)" src="https://github.com/user-attachments/assets/17744be9-14a6-4d7c-8ddb-e1bd39704597" />

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── demo.png
    └── demo-mobile.png
```

## Cách chạy

```bash
git clone https://github.com/<ten-github>/cse122-<ma-sinh-vien>.git
cd cse122-<ma-sinh-vien>/ex29
python -m http.server 5500
```

Sau đó mở `http://localhost:5500`. Cần có mạng để tải Bootstrap từ CDN.

## Kiến thức áp dụng

Bảng cuộn ngang trên màn hình hẹp, đầu bảng nền tối:

```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead data-bs-theme="dark">...</thead>
  </table>
</div>
```

Huy hiệu trạng thái:

```html
<span class="badge theme-success">Đạt</span>
<span class="badge theme-warning">Thi lại</span>
```

Responsive bằng media query:

```css
@media (max-width: 576px) {
  .table {
    font-size: 0.875rem;
  }
}
```

Bấm trang 1, 2, 3 sẽ chuyển lớp `.active` (bảng giữ nguyên dữ liệu vì đề không yêu cầu đổi dữ liệu).

## Tác giả

- Họ và tên: Dương Văn Tú
- Mã sinh viên <2551261096>

## Liên hệ

- Email: <Tuduongtuduong481@gamil.com>
