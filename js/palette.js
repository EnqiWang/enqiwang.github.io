(() => {
  const root = document.documentElement;
  const storageKey = 'portfolio-palette';
  let palette = 'blue';

  try {
    if (localStorage.getItem(storageKey) === 'pink') palette = 'pink';
  } catch {
    // The switch still works when browser storage is unavailable.
  }
  root.dataset.palette = palette;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'palette-toggle';
    toggle.setAttribute('role', 'switch');
    toggle.setAttribute('aria-label', 'Blue color palette');
    toggle.setAttribute('aria-checked', String(palette === 'blue'));
    toggle.innerHTML = '<span>Pink</span><span class="palette-toggle-track" aria-hidden="true"></span><span>Blue</span>';
    toggle.addEventListener('click', () => {
      palette = root.dataset.palette === 'blue' ? 'pink' : 'blue';
      root.dataset.palette = palette;
      toggle.setAttribute('aria-checked', String(palette === 'blue'));
      try {
        localStorage.setItem(storageKey, palette);
      } catch {
        // Keep the selected palette for this page even without storage.
      }
    });
    document.querySelector('nav[aria-label="Primary"]').append(toggle);
  });
})();
