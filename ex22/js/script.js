const nutGat = document.getElementById("nut-gat");
const dongTrangThai = document.getElementById("dong-trang-thai");

nutGat.addEventListener("click", () => {
  const dangToi = document.body.classList.toggle("toi");
  nutGat.setAttribute("aria-pressed", String(dangToi));
  dongTrangThai.textContent = dangToi
    ? "Trạng thái hiện tại: Tối"
    : "Trạng thái hiện tại: Sáng";
});
