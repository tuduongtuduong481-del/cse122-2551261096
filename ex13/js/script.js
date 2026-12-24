function layAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return (
    `<img src="images/0${chuc}.gif" alt="${chuc}">` +
    `<img src="images/0${donVi}.gif" alt="${donVi}">`
  );
}

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const dauHaiCham = `<img src="images/haicham.gif" alt=":">`;

  const htmlDongHo =
    layAnhSo(gio) +
    dauHaiCham +
    layAnhSo(phut) +
    dauHaiCham +
    layAnhSo(giay);

  document.getElementById("dong-ho").innerHTML = htmlDongHo;
  document.getElementById("loi-chao").textContent = layLoiChao(gio);
}

// Chạy ngay khi mở trang, sau đó tự nhảy mỗi giây
capNhat();
setInterval(capNhat, 1000);
