const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

let bieuThuc = "";

function capNhatManHinh(ketQuaHienThi = "0") {
  phepTinhEl.textContent = bieuThuc;
  ketQuaEl.textContent = ketQuaHienThi;
}

function dinhDangSo(so) {
  if (!Number.isFinite(so)) return "Lỗi";
  const lamTron = Math.round((so + Number.EPSILON) * 1e10) / 1e10;
  return String(lamTron);
}

function tinhBieuThucAnToan(chuoiBieuThuc) {
  if (!chuoiBieuThuc.trim()) return "0";

  // Chuyển ký hiệu hiển thị sang ký hiệu toán học chuẩn
  let chuanHoa = chuoiBieuThuc
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");

  // Xử lý phần trăm: số đứng trước % chia cho 100
  chuanHoa = chuanHoa.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

  // Chỉ cho phép số, toán tử cơ bản, dấu ngoặc và khoảng trắng
  if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  // Không cho phép chia cho 0 rõ ràng kiểu /0 hoặc / (0)
  if (/\/\s*0(?:\D|$)/.test(chuanHoa)) {
    throw new Error("Không thể chia cho 0");
  }

  const tinh = new Function(`"use strict"; return (${chuanHoa});`);
  const ketQua = tinh();

  if (typeof ketQua !== "number" || !Number.isFinite(ketQua)) {
    throw new Error("Kết quả không hợp lệ");
  }

  return dinhDangSo(ketQua);
}

function xuLyNhapGiaTri(giaTri) {
  if (giaTri === "C") {
    bieuThuc = "";
    capNhatManHinh("0");
    return;
  }

  if (giaTri === "=") {
    try {
      const ketQua = tinhBieuThucAnToan(bieuThuc);
      capNhatManHinh(ketQua);
    } catch (err) {
      capNhatManHinh("Lỗi");
    }
    return;
  }

  // Nếu trước đó vừa báo lỗi hoặc bấm tiếp số/ngoặc sau khi tính xong
  if (ketQuaEl.textContent === "Lỗi") {
    bieuThuc = "";
  }

  bieuThuc += giaTri;
  capNhatManHinh(ketQuaEl.textContent === "Lỗi" ? "0" : ketQuaEl.textContent);
}

banPhimEl.addEventListener("click", (event) => {
  const nut = event.target.closest("button[data-value]");
  if (!nut) return;
  xuLyNhapGiaTri(nut.dataset.value);
});

document.addEventListener("keydown", (event) => {
  const phim = event.key;

  if ((phim >= "0" && phim <= "9") || phim === "." || phim === "(" || phim === ")") {
    xuLyNhapGiaTri(phim);
  } else if (phim === "+") {
    xuLyNhapGiaTri("+");
  } else if (phim === "-") {
    xuLyNhapGiaTri("−");
  } else if (phim === "*") {
    xuLyNhapGiaTri("×");
  } else if (phim === "/") {
    event.preventDefault();
    xuLyNhapGiaTri("÷");
  } else if (phim === "Enter" || phim === "=") {
    event.preventDefault();
    xuLyNhapGiaTri("=");
  } else if (phim === "Escape" || phim.toLowerCase() === "c") {
    xuLyNhapGiaTri("C");
  } else if (phim === "Backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(ketQuaEl.textContent);
  }
});

capNhatManHinh("0");
