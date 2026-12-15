const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
let mode = 'system';
try { mode = localStorage.getItem('theme') || mode; } catch {}
function applyTheme() {
  root.dataset.theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
  document.querySelectorAll('[data-mode]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.mode === mode);
  });
}
applyTheme();
system.addEventListener('change', applyTheme);
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  document.querySelectorAll('[data-mode]').forEach(button => {
    button.onclick = () => {
      mode = button.dataset.mode;
      applyTheme();
      try { localStorage.setItem('theme', mode); } catch {}
    };
  });
  const viewer = document.querySelector('dialog');
  const image = viewer.querySelector('img');
  for (const link of document.querySelectorAll('.figure')) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
    };
  }
  viewer.onclick = () => viewer.close();
});
