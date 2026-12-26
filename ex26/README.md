# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## Ảnh chụp demo

<img width="1920" height="1080" alt="Ảnh chụp màn hình (481)" src="https://github.com/user-attachments/assets/9578c958-d889-4fd7-bf68-d32b5f3bf7ae" />


## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── demo.png
```

## Cách chạy

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551261096.git
cd cse122-2551261096/ex26
```

Sau đó mở bằng Live Server. Cần có mạng để tải Bootstrap từ CDN.

## Kiến thức em đã vận dụng

**1. Lưới biểu mẫu responsive**

```html
<form id="frmClb" class="row g-5" data-bs-validate>
  <div class="md:col-6 form-field">...</div>
</form>
```

**2. Chặn tải lại trang và kiểm tra dữ liệu**

```js
frm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!frm.checkValidity()) return;
});
```

**3. Ẩn thông báo khi bấm Nhập lại**

```js
frm.addEventListener('reset', () => {
  ketQua.classList.add('d-none');
});
```

## Suy ra được

- `required` và `type="email"` giúp trình duyệt tự kiểm tra dữ liệu.
- Dùng `textContent` để hiện dữ liệu người dùng nhập, tránh chèn mã HTML vào trang.
- Sự kiện `reset` nằm trên thẻ `form`, không cần gắn riêng cho nút.

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096

## Liên hệ

- Email: `<Tuduongtuduong481@gmail.com>`
- GitHub: `<https://github.com/tuduongtuduong481-del/cse122-2551261096>`
