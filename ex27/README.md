# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

Trang "Danh lam thắng cảnh" gồm 3 thẻ địa danh, hộp thoại xem chi tiết và 2 mục hỏi đáp.

## Ảnh demo

Giao diện chính:

<img width="1920" height="1080" alt="Ảnh chụp màn hình (531)" src="https://github.com/user-attachments/assets/a4a088fa-d1bc-4acb-a0b5-f26bc4c71537" />


Khi bấm nút "Chi tiết":

<img width="1920" height="1080" alt="Ảnh chụp màn hình (532)" src="https://github.com/user-attachments/assets/2688c0e8-6023-42a9-97a5-81bb705257ab" />

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── readme.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Cần có mạng để tải Bootstrap từ CDN.

```bash
git clone [https://github.com/duongvan-tu/cse122-2551261096.git](https://github.com/duongvan-tu/cse122-2551261096.git)
cd cse122-2551261096/ex27
```

Sau đó mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Kiến thức đã áp dụng

### Lưới responsive

1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px.

```html
<div class="row g-7">
  <div class="col-12 sm:col-6 lg:col-4">...</div>
</div>
```

### Dialog

Nút bấm mở hộp thoại bằng thuộc tính `data-bs-*`.

```html
<button
  type="button"
  class="btn btn-solid-theme-danger mt-auto w-100"
  data-bs-toggle="dialog"
  data-bs-target="#es"
  data-title="Hang Sơn Đoòng"
  data-info="Lịch trình: Khám phá hang động 4 ngày 3 đêm, trekking rừng nguyên sinh. Giá vé: 70.000.000đ/người.">
  Chi tiết
</button>
```

Một hộp thoại dùng chung cho cả 3 thẻ, nội dung được lấy từ nút vừa bấm.

```js
const dialogEl = document.getElementById("es");
const titleEl = document.getElementById("esTitle");
const bodyEl = document.getElementById("esBody");

dialogEl.addEventListener("show.bs.dialog", (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;
  titleEl.textContent = trigger.getAttribute("data-title") || "Chi tiết địa danh";
  bodyEl.textContent = trigger.getAttribute("data-info") || "";
});
```

### Accordion

Hai thẻ `<details>` có cùng `name` nên mở mục này thì mục kia tự đóng.

```html
<details class="accordion-item" name="ac" open>
  <summary class="accordion-header">Kinh nghiệm du lịch</summary>
  <div class="accordion-body">...</div>
</details>
```

### Cắt ảnh trong thẻ

```css
.card-img-top {
  height: 175px;
  object-fit: cover;
}
```

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096
- Trường: Đại học Thủy Lợi

## Liên hệ

- GitHub: https://github.com/duongvan-tu (repo phụ: https://github.com/tuduongtuduong481-del)
