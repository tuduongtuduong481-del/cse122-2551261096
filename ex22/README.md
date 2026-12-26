# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Bài tập môn CSE122, Chương 3: CSS3 hiện đại. Trang có một nút gạt để chuyển giữa chế độ Sáng và Tối, gồm 3 thẻ thông tin và dòng trạng thái ở cuối trang.

## Ảnh chụp demo
<img width="1920" height="1080" alt="Ảnh chụp màn hình (446)" src="https://github.com/user-attachments/assets/517896ae-616b-4e72-9af6-c19284b7f2d8" />
<img width="1920" height="1080" alt="Ảnh chụp màn hình (447)" src="https://github.com/user-attachments/assets/bb965901-0d4d-4f4c-859a-7cd643489f99" />



## Cấu trúc thư mục

```text
ex22/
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
cd cse122-2551261096/ex22
```

Sau đó mở `index.html` bằng trình duyệt hoặc Live Server.

## Kiến thức em đã vận dụng

**1. Khai báo màu bằng biến CSS**

```css
:root {
  --nen: #ffffff;
  --chu: #0f172a;
  --the: #f1f5f9;
}

body.toi {
  --nen: #0f172a;
  --chu: #e2e8f0;
  --the: #1e293b;
}
```

**2. Dùng biến và chuyển màu mượt**

```css
body {
  background: var(--nen);
  color: var(--chu);
  transition: background 0.3s, color 0.3s;
}
```

**3. Nút gạt**

```css
.cong-gat {
  width: 64px;
  height: 32px;
  border-radius: 999px;
}

body.toi .cong-gat::after {
  transform: translateX(32px);
}
```

**4. Bật / tắt chế độ tối bằng JavaScript**

```js
const nut = document.querySelector('.cong-gat');

nut.addEventListener('click', () => {
  document.body.classList.toggle('toi');
});
```

## Suy ra được

- Dùng biến CSS thì chỉ cần đổi giá trị ở một chỗ, mọi thành phần dùng biến đó đổi theo.
- `classList.toggle` vừa thêm vừa bỏ class, không cần viết `if` để đổi giao diện.
- `transition` giúp màu chuyển dần, không bị giật.

## Tác giả

- Họ tên: Dương Văn Tú
- Mã sinh viên: 2551261096

## Liên hệ

- Email: `<Tuduongtudong481@gmail.com>`
- GitHub: `<https://github.com/tuduongtuduong481-del/cse122-2551261096>`
