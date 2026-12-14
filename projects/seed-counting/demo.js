(() => {
  const root = document.querySelector('[data-comparison]');
  if (!root) return;
  const live = root.querySelector('[data-live]');
  const fallback = root.querySelector('[data-fallback]');
  const range = root.querySelector('input[type="range"]');
  const top = root.querySelector('[data-top]');
  const divider = root.querySelector('[data-divider]');
  const setPosition = (value) => {
    const position = Math.max(0, Math.min(100, Number(value)));
    top.style.clipPath = `inset(0 0 0 ${position}%)`;
    divider.style.left = `${position}%`;
    range.setAttribute('aria-valuetext', `Input visible to ${Math.round(position)} percent; watershed result visible to ${Math.round(100 - position)} percent`);
  };
  range.addEventListener('input', () => setPosition(range.value));
  setPosition(range.value);
  fallback.hidden = true;
  live.hidden = false;
})();
