const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function dinhDangThu(dateObj) {
  const tenThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(dateObj);
  return tenThu.charAt(0).toUpperCase() + tenThu.slice(1).toLowerCase();
}

function capNhatToLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);
  hienNam.textContent = String(nam);
  hienThang.textContent = `Tháng ${thang}`;
  hienNgay.textContent = String(ngay);
  hienThu.textContent = dinhDangThu(dateObj);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  capNhatToLich(
    Number(inputNgay.value),
    Number(inputThang.value),
    Number(inputNam.value)
  );
});

capNhatLoiChao();
capNhatToLich(
  Number(inputNgay.value),
  Number(inputThang.value),
  Number(inputNam.value)
);
