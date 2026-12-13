const formThemViec = document.getElementById("form-them-viec");
const inputTenViec = document.getElementById("input-ten-viec");
const danhSachViecEl = document.getElementById("danh-sach-viec");
const chanTrangEl = document.getElementById("chan-trang");

let danhSachCongViec = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false },
];

function capNhatChanTrang() {
  const soViecChuaHoanThanh = danhSachCongViec.filter((viec) => !viec.done).length;
  chanTrangEl.textContent = `Còn ${soViecChuaHoanThanh} việc chưa hoàn thành`;
}

function renderDanhSach() {
  danhSachViecEl.innerHTML = "";

  danhSachCongViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const noiDungDiv = document.createElement("div");
    noiDungDiv.className = "noi-dung-viec";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.textContent = viec.done ? "✓" : "";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.title;

    noiDungDiv.appendChild(oKiem);
    noiDungDiv.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", () => {
      viec.done = !viec.done;
      renderDanhSach();
    });

    nutXoa.addEventListener("click", (event) => {
      event.stopPropagation();
      danhSachCongViec = danhSachCongViec.filter((item) => item.id !== viec.id);
      renderDanhSach();
    });

    li.appendChild(noiDungDiv);
    li.appendChild(nutXoa);
    danhSachViecEl.appendChild(li);
  });

  capNhatChanTrang();
}

formThemViec.addEventListener("submit", (event) => {
  event.preventDefault();
  const tenMoi = inputTenViec.value.trim();
  if (!tenMoi) return;

  danhSachCongViec.push({
    id: Date.now() + Math.random(),
    title: tenMoi,
    done: false,
  });

  inputTenViec.value = "";
  inputTenViec.focus();
  renderDanhSach();
});

renderDanhSach();
