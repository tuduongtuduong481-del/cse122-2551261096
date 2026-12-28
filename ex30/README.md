
# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Demo

Máy tính:
<img width="1920" height="1080" alt="Ảnh chụp màn hình (554)" src="https://github.com/user-attachments/assets/d8c657f6-24a7-4b2f-81ec-cdf4b2d10e1e" />


## Cách chạy

```bash
git clone https://github.com/<ten-github>/cse122-<ma-sinh-vien>.git
cd cse122-<ma-sinh-vien>/ex30
python -m http.server 5500
```

Sau đó mở `http://localhost:5500`.

## Kiến thức áp dụng

Bố cục toàn màn hình:

```html
<div class="row g-0 min-vh-100">
  <aside class="sidebar bg-inverse fg-white p-5">...</aside>
  <main class="col p-7">...</main>
</div>
```

Responsive bằng media query:

```css
@media (max-width: 767.98px) {
  .sidebar {
    width: 100%;
  }
}
```

## Tác giả

- Họ và tên: Dương Văn Tú
- Mã sinh viên: <2551261096>

## Liên hệ

- Email: <Tuduongtuduong481@gmail.com>
