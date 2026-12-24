const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const phimList = document.querySelectorAll(".phim");

let bieuThuc = "";
let daTinhXong = false;

function capNhatManHinh(ketQuaText = "0") {
  phepTinhEl.textContent = bieuThuc.replace(/\*/g, " * ").replace(/\//g, " / ").replace(/\+/g, " + ");
  ketQuaEl.textContent = ketQuaText;
}

function laBieuThucAnToan(expr) {
  return /^[0-9+\-*/().\s]+$/.test(expr);
}

function tinhBieuThuc(expr) {
  const cleaned = expr.trim();
  if (!cleaned || !laBieuThucAnToan(cleaned)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  // Kiểm tra cân bằng dấu ngoặc
  let demNgoac = 0;
  for (const ch of cleaned) {
    if (ch === "(") demNgoac++;
    if (ch === ")") demNgoac--;
    if (demNgoac < 0) throw new Error("Sai ngoặc");
  }
  if (demNgoac !== 0) throw new Error("Thiếu ngoặc đóng");

  // Không cho phép toán tử liên tiếp sai (trừ dấu âm mở đầu hoặc sau ngoặc/toán tử)
  if (/[+*/]{2,}/.test(cleaned)) {
    throw new Error("Toán tử không hợp lệ");
  }

  const giaTri = Function(`"use strict"; return (${cleaned});`)();

  if (typeof giaTri !== "number" || !Number.isFinite(giaTri)) {
    throw new Error("Lỗi phép tính");
  }

  return Number(giaTri.toPrecision(12)).toString();
}

function xuLyNhapGiaTri(val) {
  const laToanTu = ["+", "-", "*", "/"].includes(val);

  if (daTinhXong) {
    if (laToanTu) {
      bieuThuc = ketQuaEl.textContent === "Lỗi" ? "" : ketQuaEl.textContent;
    } else {
      bieuThuc = "";
    }
    daTinhXong = false;
  }

  // Tránh hai dấu chấm thập phân trong cùng một số
  if (val === ".") {
    const phanCuoi = bieuThuc.split(/[+\-*/()]/).pop();
    if (phanCuoi.includes(".")) return;
    if (phanCuoi === "") bieuThuc += "0";
  }

  // Tự chèn * nếu bấm số/ngoặc mở ngay sau ngoặc đóng
  if (bieuThuc.endsWith(")") && (/[0-9.]/.test(val) || val === "(")) {
    bieuThuc += "*";
  }

  bieuThuc += val;
  capNhatManHinh(bieuThuc);
}

function xoaManHinh() {
  bieuThuc = "";
  daTinhXong = false;
  capNhatManHinh("0");
}

function xuLyBang() {
  if (!bieuThuc) return;

  try {
    const ketQua = tinhBieuThuc(bieuThuc);
    phepTinhEl.textContent = bieuThuc
      .replace(/\*/g, " * ")
      .replace(/\//g, " / ")
      .replace(/\+/g, " + ")
      .replace(/-/g, " - ");
    ketQuaEl.textContent = ketQua;
    daTinhXong = true;
  } catch {
    ketQuaEl.textContent = "Lỗi";
    daTinhXong = true;
  }
}

phimList.forEach((phim) => {
  phim.addEventListener("click", () => {
    const action = phim.dataset.action;
    const value = phim.dataset.value;

    if (action === "clear") {
      xoaManHinh();
    } else if (action === "equals") {
      xuLyBang();
    } else if (value) {
      xuLyNhapGiaTri(value);
    }
  });
});

// Hỗ trợ gõ bàn phím vật lý
document.addEventListener("keydown", (e) => {
  if (/^[0-9+\-*/().]$/.test(e.key)) {
    xuLyNhapGiaTri(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    xuLyBang();
  } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
    xoaManHinh();
  } else if (e.key === "Backspace" && !daTinhXong) {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(bieuThuc || "0");
  }
});
