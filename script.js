const root = document.documentElement;
const themeOptions = document.querySelectorAll('[data-set-theme]');
const menu = document.querySelector('#menu');
const links = document.querySelector('#navlinks');
function setTheme(value, persist = false) {
  const theme = value === 'dark' ? 'dark' : 'light';
  root.dataset.theme = theme;
  themeOptions.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setTheme === theme)));
  if (persist) { try { localStorage.setItem('theme', theme); } catch (e) {} }
}
setTheme(root.dataset.theme);
themeOptions.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.setTheme, true)));
menu?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
