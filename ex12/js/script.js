const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio <= 17) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function vietHoaChuCaiDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function laNgayHopLe(nam, thang, ngay) {
  const date = new Date(nam, thang - 1, ngay);
  return (
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay
  );
}

function hienThiLich(nam, thang, ngay) {
  if (!laNgayHopLe(nam, thang, ngay)) {
    alert("Ngày/Tháng/Năm không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  const date = new Date(nam, thang - 1, ngay);
  const thu = vietHoaChuCaiDau(dinhDangThu.format(date));

  document.getElementById("nam").textContent = nam;
  document.getElementById("thang").textContent = `Tháng ${thang}`;
  document.getElementById("ngay").textContent = ngay;
  document.getElementById("thu").textContent = thu;
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  document.getElementById("loi-chao").textContent = layLoiChao(gio);
}

// Khởi tạo theo ngày và giờ hiện tại của máy tính
const homNay = new Date();
const namHienTai = homNay.getFullYear();
const thangHienTai = homNay.getMonth() + 1;
const ngayHienTai = homNay.getDate();

document.getElementById("input-ngay").value = ngayHienTai;
document.getElementById("input-thang").value = thangHienTai;
document.getElementById("input-nam").value = namHienTai;

hienThiLich(namHienTai, thangHienTai, ngayHienTai);
capNhatLoiChao();

// Xử lý submit biểu mẫu và chặn tải lại trang
document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(document.getElementById("input-ngay").value);
  const thang = Number(document.getElementById("input-thang").value);
  const nam = Number(document.getElementById("input-nam").value);

  hienThiLich(nam, thang, ngay);
});
