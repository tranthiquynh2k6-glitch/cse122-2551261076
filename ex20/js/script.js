document.addEventListener("DOMContentLoaded", () => {
  const anhMau = document.getElementById("anh-mau");
  const cacNut = document.querySelectorAll(".nut-hieu-ung");

  const danhSachClassHieuUng = Array.from(cacNut).map(
    (nut) => `hieu-ung-${nut.dataset.effect}`
  );

  function apDungHieuUng(tenHieuUng) {
    anhMau.classList.remove(...danhSachClassHieuUng);
    anhMau.classList.add(`hieu-ung-${tenHieuUng}`);

    cacNut.forEach((nut) => {
      const dangChon = nut.dataset.effect === tenHieuUng;
      nut.classList.toggle("active", dangChon);
      nut.setAttribute("aria-pressed", String(dangChon));
    });
  }

  cacNut.forEach((nut) => {
    nut.addEventListener("click", () => {
      apDungHieuUng(nut.dataset.effect);
    });
  });

  // Mặc định chọn Gray khi tải trang
  apDungHieuUng("gray");
});
