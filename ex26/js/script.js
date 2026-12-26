const frm = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

frm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!frm.checkValidity()) return;

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = document.querySelector('input[name="kn"]:checked').value;

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove('d-none');
});

frm.addEventListener('reset', () => {
  ketQua.classList.add('d-none');
});
