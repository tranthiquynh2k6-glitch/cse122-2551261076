const nutChuyenCheDo = document.getElementById("nut-chuyen-che-do");
const dongTrangThai = document.getElementById("trang-thai-che-do");

function capNhatTrangThai(laCheDoToi) {
  document.body.classList.toggle("toi", laCheDoToi);
  nutChuyenCheDo.setAttribute("aria-checked", String(laCheDoToi));

  dongTrangThai.textContent = laCheDoToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutChuyenCheDo.addEventListener("click", () => {
  const dangLaToi = document.body.classList.contains("toi");
  capNhatTrangThai(!dangLaToi);
});
