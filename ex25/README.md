# Bài 25: Trang du lịch với Navbar & Grid

Bài tập môn CSE122, Chương 4: Thiết kế giao diện responsive với Bootstrap 6. Trang chủ CSE.TLU Travel gồm thanh điều hướng, khối tiêu đề, 3 thẻ địa danh và chân trang.

## Ảnh chụp demo

<img width="1920" height="1080" alt="Ảnh chụp màn hình (457)" src="https://github.com/user-attachments/assets/7ca07ea0-5f90-435a-b006-290bf272781a" />


## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── demo.png
```

## Cách chạy

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551261096.git
cd cse122-2551261096/ex25
```

Sau đó mở bằng Live Server. Cần có mạng để tải Bootstrap từ CDN.

## Kiến thức em đã vận dụng

**1. JavaScript của Bootstrap 6 dạng module**

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

**2. Lưới 3 cột responsive**

```html
<div class="row g-7">
  <div class="md:col-4">...</div>
</div>
```

**3. Menu thu gọn bằng Drawer**

```html
<button class="btn-icon navbar-toggler" data-bs-toggle="drawer" data-bs-target="#menu">
  <span class="navbar-toggler-icon"></span>
</button>
<dialog class="drawer drawer-end" id="menu">...</dialog>
```

**4. Ảnh đồng chiều cao**

```css
.card-img-top {
  height: 180px;
  object-fit: cover;
}
```

## Suy ra được

- Bootstrap 6 viết breakpoint ở đầu lớp: `md:col-4`, `lg:navbar-expand`.
- Thiếu `type="module"` thì nút mở menu không hoạt động.
- `h-100` giúp các thẻ trong cùng một hàng cao bằng nhau.

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096

## Liên hệ

- Email: `<Tuduongtuduong481@gmail.com>`
- GitHub: `<https://github.com/tuduongtuduong481-del/cse122-2551261096/new/main>`
