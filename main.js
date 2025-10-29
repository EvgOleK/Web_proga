const search = document.getElementById('search');
const btn = document.getElementById('search-btn');
const input = document.getElementById('search-input');

btn.addEventListener('click', () => {
  const isOpen = search.classList.toggle('open');
  if (isOpen) {
    input.focus();
  } else {
    input.blur();
  }
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    search.classList.remove('open');
    input.blur();
  }
});