const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");
const loiChao = document.getElementById("loi-chao");

function layDuongDanAnhSo(chuSo) {
  return `images/0${chuSo}.gif`;
}

function capNhatCapSo(giaTri, imgChuc, imgDonVi) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;

  imgChuc.src = layDuongDanAnhSo(hangChuc);
  imgChuc.alt = `Chữ số ${hangChuc}`;

  imgDonVi.src = layDuongDanAnhSo(hangDonVi);
  imgDonVi.alt = `Chữ số ${hangDonVi}`;
}

function capNhatLoiChao(gio) {
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều";
  } else {
    loiChao.textContent = "Chào buổi tối";
  }
}

function capNhat() {
  const hienTai = new Date();
  const gio = hienTai.getHours();
  const phut = hienTai.getMinutes();
  const giay = hienTai.getSeconds();

  capNhatCapSo(gio, gioChuc, gioDonVi);
  capNhatCapSo(phut, phutChuc, phutDonVi);
  capNhatCapSo(giay, giayChuc, giayDonVi);
  capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
