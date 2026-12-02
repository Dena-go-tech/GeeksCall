const themeBtn = document.getElementById('themeBtn');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
  themeBtn.textContent = 'Тёмная тема';
}

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');

  if (document.body.classList.contains('light')) {
    themeBtn.textContent = 'Тёмная тема';
    localStorage.setItem('theme', 'light');
  } else {
    themeBtn.textContent = 'Светлая тема';
    localStorage.setItem('theme', 'dark');
  }
});
