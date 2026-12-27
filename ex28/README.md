# Bài 28: Trình chiếu ảnh Carousel & Tabs

Trang "Khám phá điểm đến" gồm bộ trình chiếu ảnh 3 slide có chú thích phủ ảnh và thanh chuyển đổi 3 tab thông tin.

## Ảnh demo

Giao diện chính:
<img width="1920" height="1080" alt="Ảnh chụp màn hình (536)" src="https://github.com/user-attachments/assets/110ee3a2-ef0d-4ed6-95d3-985a8d373d9e" />

Chuyển slide trình chiếu:

<img width="1920" height="1080" alt="Ảnh chụp màn hình (537)" src="https://github.com/user-attachments/assets/02b72029-fdee-4543-84b7-61c94ff0cf3d" />

<img width="1920" height="1080" alt="Ảnh chụp màn hình (538)" src="https://github.com/user-attachments/assets/54193369-bcc3-438a-a58f-461c7afd8afe" />


## Cấu trúc thư mục

```text
ex28/
├── index.html
├── readme.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Cách chạy

Cần có mạng để tải Bootstrap từ CDN.

```bash
git clone [https://github.com/duongvan-tu/cse122-2551261096.git](https://github.com/duongvan-tu/cse122-2551261096.git)
cd cse122-2551261096/ex28
```

Sau đó mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Kiến thức đã áp dụng

### Carousel phủ ảnh

```html
<div id="heroCarousel" class="carousel slide carousel-overlay rounded overflow-hidden shadow" data-bs-autoplay="true">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="images/1-vinh-ha-long.jpg" class="d-block w-100 h-380 object-fit-cover" alt="Vịnh Hạ Long">
    </div>
  </div>
</div>
```

### Chú thích tiện ích

```html
<div class="position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded p-7">
  <h5>Vịnh Hạ Long</h5>
  <p>Kỳ quan thiên nhiên thế giới</p>
</div>
```

### Điều khiển & chỉ mục

```html
<div class="carousel-overlay-controls">
  <button class="btn btn-subtle-theme-secondary" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
    <span class="carousel-icon-prev" aria-hidden="true"></span>
    <span class="visually-hidden">Trước</span>
  </button>
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" class="active" aria-current="true"></button>
  </div>
</div>
```

### Nav Pills & Tab Content

```html
<div class="nav nav-pills justify-content-center gap-2 mb-4" role="tablist">
  <button class="nav-link active" type="button" data-bs-toggle="tab" data-bs-target="#t1">Giới thiệu</button>
</div>
<div class="tab-content bg-body border rounded shadow p-7">
  <div class="tab-pane fade show active" id="t1">...</div>
</div>
```

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096
- Trường: Đại học Thủy Lợi

## Liên hệ

- GitHub: https://github.com/tuduongtuduong481-del/cse122-2551261096
