const titles = {
  overview: 'Bảng điều khiển học phần Web',
  students: 'Danh sách sinh viên',
  assignments: 'Quản lý bài tập',
  reports: 'Báo cáo tiến độ'
};

const navLinks = document.querySelectorAll('#ex30-nav .nav-link');
const titleEl = document.getElementById('ex30-title');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    navLinks.forEach((item) => {
      item.classList.remove('active', 'bg-primary');
      item.classList.add('fg-opacity-50');
      item.removeAttribute('aria-current');
    });

    link.classList.add('active', 'bg-primary');
    link.classList.remove('fg-opacity-50');
    link.setAttribute('aria-current', 'page');

    if (titleEl) {
      titleEl.textContent = titles[link.dataset.section] || titles.overview;
    }
  });
});

const dialog = document.getElementById('add-assignment-dialog');
const openBtn = document.getElementById('btn-add-assignment');
const cancelBtn = document.getElementById('cancel-assignment');
const form = document.getElementById('add-assignment-form');
const chapterList = document.getElementById('chapter-list');

if (dialog && openBtn && cancelBtn && form && chapterList) {
  openBtn.addEventListener('click', () => dialog.showModal());
  cancelBtn.addEventListener('click', () => dialog.close());

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('assignment-name');
    const chapterSelect = document.getElementById('assignment-chapter');
    const name = nameInput?.value.trim() || '';
    if (!name) return;

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    const label = document.createElement('span');
    label.textContent = `${chapterSelect?.value || 'Chương 4: Bootstrap 6'} — ${name}`;

    const badge = document.createElement('span');
    badge.className = 'badge theme-info';
    badge.textContent = 'Mới tạo';

    li.append(label, badge);
    chapterList.prepend(li);

    nameInput.value = '';
    dialog.close();
  });
}