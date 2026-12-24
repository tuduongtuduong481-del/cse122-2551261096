let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("input-viec");
const ulDanhSach = document.getElementById("danh-sach-viec");
const elThongKe = document.getElementById("thong-ke");

function capNhatThongKe() {
  const soChuaHoanThanh = danhSachCongViec.filter((viec) => !viec.done).length;
  elThongKe.textContent = `Còn ${soChuaHoanThanh} việc chưa hoàn thành`;
}

function renderDanhSach() {
  ulDanhSach.innerHTML = "";

  danhSachCongViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng công việc hoặc ô vuông để bật/tắt trạng thái hoàn thành
    li.addEventListener("click", () => {
      viec.done = !viec.done;
      renderDanhSach();
    });

    // Bấm nút Xoá chỉ xoá công việc, không kích hoạt toggle của li
    nutXoa.addEventListener("click", (event) => {
      event.stopPropagation();
      danhSachCongViec = danhSachCongViec.filter((item) => item.id !== viec.id);
      renderDanhSach();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    ulDanhSach.appendChild(li);
  });

  capNhatThongKe();
}

formViec.addEventListener("submit", (event) => {
  event.preventDefault();
  const tenMoi = inputViec.value.trim();
  if (!tenMoi) return;

  danhSachCongViec.push({
    id: Date.now(),
    ten: tenMoi,
    done: false
  });

  inputViec.value = "";
  inputViec.focus();
  renderDanhSach();
});

renderDanhSach();
