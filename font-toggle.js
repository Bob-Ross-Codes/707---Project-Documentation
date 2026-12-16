(() => {
  const button = document.querySelector('#font-toggle');
  if (!button) return;
  button.disabled = false;
  button.addEventListener('click', () => {
    const enabled = document.documentElement.classList.toggle('comic-sans-mode');
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'Restore original fonts' : 'Use Comic Sans';
  });
})();
