# Bài 23: Thư viện ảnh với hiệu ứng Hover Zoom

Bài tập môn CSE122, Chương 3: CSS3 hiện đại. Trang hiển thị 6 danh thắng Việt Nam trên lưới 3 cột. Khi rê chuột vào ảnh, ảnh phóng to mượt mà bên trong khung bo góc.
## ảnh chụp đề mô
![Uploading Ảnh chụp màn hình (442).png…]()

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── ...
    ├── 6-phong-nha.jpg
    └── demo.png
```

## Cách chạy

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551261096.git
cd cse122-2551261096/ex23
```

Sau đó mở `index.html` bằng trình duyệt, hoặc dùng extension Live Server trong VS Code.

## Kiến thức em đã áp dụng

**1. Chia lưới 3 cột bằng CSS Grid**

```css
.luoi-anh {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

**2. Phóng to ảnh khi rê chuột, không tràn khung**

```css
.o-anh { overflow: hidden; border-radius: 12px; }
.o-anh img { transition: transform 0.4s ease; }
.o-anh:hover img { transform: scale(1.12); }
```

**3. Lớp phủ tên địa danh**

```html
<figure class="o-anh">
  <img src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long">
  <figcaption class="lop-phu">Vịnh Hạ Long</figcaption>
</figure>
```

```css
.lop-phu {
  position: absolute;
  inset: auto 0 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
}
```

## Suy ra được

- `overflow: hidden` phải đặt ở khung chứa, không phải ở thẻ `img`.
- `transition` đặt ở trạng thái bình thường thì ảnh mượt cả khi rê vào và rê ra.
- `position: absolute` cần khung cha có `position: relative`.

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096

## Liên hệ

- Email: `<Tuduongtuduong481@gmail.com>`
- GitHub: `<https://github.com/tuduongtuduong481-del/cse122-2551261096/new/main>`
