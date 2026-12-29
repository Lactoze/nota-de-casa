(() => {
  const key = 'notadecasa-theme';
  const buttons = document.querySelectorAll('.swatch[data-theme]');
  const apply = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(key, theme);
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.theme === theme));
  };
  apply(localStorage.getItem(key) || 'vox-classico');
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.theme)));
})();
