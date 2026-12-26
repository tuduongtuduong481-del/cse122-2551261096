# Bài 24: Bảng giá dịch vụ 3 gói (Pricing Table)

Bài tập môn CSE122, Chương 3: CSS3 hiện đại. Trang hiển thị 3 gói khoá học, gói Pro ở giữa được làm nổi bật. Chỉ dùng HTML và CSS thuần.

## Ảnh chụp demo
<img width="1920" height="1080" alt="Ảnh chụp màn hình (441)" src="https://github.com/user-attachments/assets/55c822e1-ab32-49d5-a800-2381d9a5db41" />


## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── demo.png
```

## Cách chạy

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551261096.git
cd cse122-2551261096/ex24
```

Sau đó mở `index.html` bằng trình duyệt hoặc Live Server.

## Kiến thức em đã vận dụng

**1. Lưới 3 cột bằng Grid**

```css
.plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

**2. Căn nút xuống đáy thẻ bằng Flexbox**

```css
.plan { display: flex; flex-direction: column; }
.features { flex: 1; }
```

**3. Làm nổi bật gói Pro**

```css
.plan.hot {
  border: 2px solid #4f46e5;
  transform: translateY(-10px);
  box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22);
}
```

**4. Responsive**

```css
@media (max-width: 768px) {
  .plans { grid-template-columns: 1fr; }
  .plan.hot { transform: none; }
}
```

## suy ra được

- `flex: 1` cho danh sách quyền lợi giúp nút luôn nằm ở đáy thẻ dù số dòng khác nhau.
- `translateY` chỉ dịch chuyển phần hiển thị, không làm xô lệch các thẻ khác.
- `.plan.hot` chọn phần tử có đồng thời cả hai class.

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096

## Liên hệ

- Email: `<Tuduongtuduong481@gmail.com>`
- GitHub: `<https://github.com/tuduongtuduong481-del/cse122-2551261096/new/main>`
