(() => {
  const root = document.documentElement;
  const storageKey = 'portfolio-palette';
  let palette = 'blue';

  try {
    if (localStorage.getItem(storageKey) === 'pink') palette = 'pink';
  } catch {
    // Palette swapping still works when browser storage is unavailable.
  }
  root.dataset.palette = palette;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'palette-toggle';
    const updateLabel = () => {
      const label = `Switch to ${palette === 'blue' ? 'pink' : 'blue'} color palette`;
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    };
    updateLabel();
    toggle.innerHTML = '<svg class="palette-swap-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4"/></svg>';
    toggle.addEventListener('click', () => {
      palette = root.dataset.palette === 'blue' ? 'pink' : 'blue';
      root.dataset.palette = palette;
      updateLabel();
      try {
        localStorage.setItem(storageKey, palette);
      } catch {
        // Keep the selected palette for this page even without storage.
      }
    });
    document.querySelector('nav[aria-label="Primary"]').append(toggle);
  });
})();
