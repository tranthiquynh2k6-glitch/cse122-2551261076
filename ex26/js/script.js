const clubForm = document.getElementById("frmClb");
const fullNameInput = document.getElementById("hoTen");
const studentIdInput = document.getElementById("maSv");
const emailInput = document.getElementById("email");
const classSelect = document.getElementById("lop");
const goalTextarea = document.getElementById("mucTieu");
const commitCheckbox = document.getElementById("camKet");
const resultBox = document.getElementById("ketQua");

function getSelectedSkill() {
  const checkedSkill = clubForm.querySelector('input[name="kn"]:checked');
  return checkedSkill ? checkedSkill.value : "HTML5 / CSS3";
}

function showResultBox(message) {
  if (!resultBox) return;
  resultBox.textContent = message;
  resultBox.classList.remove("d-none");
}

function hideResultBox() {
  if (!resultBox) return;
  resultBox.textContent = "";
  resultBox.classList.add("d-none");
}

clubForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const studentId = studentIdInput.value.trim();
  fullNameInput.value = fullName;
  studentIdInput.value = studentId;

  if (!clubForm.checkValidity()) {
    clubForm.reportValidity();
    return;
  }

  const studentClass = classSelect.value;
  const skill = getSelectedSkill();

  showResultBox(
    `Đăng ký thành công: ${fullName} (${studentId} - ${studentClass}) | Kỹ năng: ${skill}`
  );
});

clubForm.addEventListener("reset", () => {
  hideResultBox();
  if (goalTextarea) {
    goalTextarea.value = "";
  }
  if (emailInput) {
    emailInput.setCustomValidity("");
  }
});
