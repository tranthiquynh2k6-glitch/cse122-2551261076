const formDangKy = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan-mat-khau");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");

function datTrangThaiLoi(inputEl, tbEl, thongBao) {
  inputEl.classList.remove("ok");
  inputEl.classList.add("loi");
  tbEl.classList.remove("ok");
  tbEl.classList.add("loi");
  tbEl.textContent = `✗ ${thongBao}`;
  return false;
}

function datTrangThaiHopLe(inputEl, tbEl) {
  inputEl.classList.remove("loi");
  inputEl.classList.add("ok");
  tbEl.classList.remove("loi");
  tbEl.classList.add("ok");
  tbEl.textContent = "✓ Hợp lệ";
  return true;
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (!giaTri) {
    return datTrangThaiLoi(hoTenInput, tbHoTen, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return datTrangThaiLoi(hoTenInput, tbHoTen, "Họ và tên phải có tối thiểu 2 ký tự");
  }
  return datTrangThaiHopLe(hoTenInput, tbHoTen);
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (!giaTri) {
    return datTrangThaiLoi(emailInput, tbEmail, "Email không được để trống");
  }
  if (!giaTri.includes("@")) {
    return datTrangThaiLoi(emailInput, tbEmail, "Email không hợp lệ (thiếu ký tự @)");
  }

  const phanTach = giaTri.split("@");
  const tenMien = phanTach[1] || "";
  if (!tenMien || !tenMien.includes(".") || tenMien.startsWith(".") || tenMien.endsWith(".")) {
    return datTrangThaiLoi(emailInput, tbEmail, "Email không hợp lệ (thiếu tên miền)");
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!regexEmail.test(giaTri)) {
    return datTrangThaiLoi(emailInput, tbEmail, "Email không hợp lệ");
  }

  return datTrangThaiHopLe(emailInput, tbEmail);
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (!giaTri) {
    return datTrangThaiLoi(matKhauInput, tbMatKhau, "Mật khẩu không được để trống");
  }
  if (giaTri.length < 6) {
    return datTrangThaiLoi(matKhauInput, tbMatKhau, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return datTrangThaiHopLe(matKhauInput, tbMatKhau);
}

function kiemTraXacNhanMatKhau() {
  const giaTri = xacNhanInput.value;
  if (!giaTri) {
    return datTrangThaiLoi(xacNhanInput, tbXacNhan, "Xác nhận mật khẩu không được để trống");
  }
  if (giaTri !== matKhauInput.value) {
    return datTrangThaiLoi(xacNhanInput, tbXacNhan, "Mật khẩu xác nhận không khớp");
  }
  return datTrangThaiHopLe(xacNhanInput, tbXacNhan);
}

hoTenInput.addEventListener("input", kiemTraHoTen);
emailInput.addEventListener("input", kiemTraEmail);
matKhauInput.addEventListener("input", () => {
  kiemTraMatKhau();
  if (xacNhanInput.value) {
    kiemTraXacNhanMatKhau();
  }
});
xacNhanInput.addEventListener("input", kiemTraXacNhanMatKhau);

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();

  const hopLeHoTen = kiemTraHoTen();
  const hopLeEmail = kiemTraEmail();
  const hopLeMatKhau = kiemTraMatKhau();
  const hopLeXacNhan = kiemTraXacNhanMatKhau();

  if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
    alert("Đăng ký tài khoản thành công!");
  }
});
