// Project gallery: filter buttons (aria-pressed) and a full-size photo viewer (<dialog>).
const grid = document.querySelector('[data-projects]');
if (grid) {
  const buttons = document.querySelectorAll('[data-filter]');
  const status = document.querySelector('[data-filter-status]');
  const empty = document.querySelector('[data-projects-empty]');
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      grid.querySelectorAll('.project').forEach((p) => {
        const match = f === 'all' || p.dataset.categories.split(' ').includes(f);
        p.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}: ${btn.textContent.trim()}.`;
    })
  );
}

const dialog = document.querySelector('[data-lightbox-dialog]');
if (dialog && typeof dialog.showModal === 'function') {
  const img = dialog.querySelector('[data-lightbox-img]');
  const cap = dialog.querySelector('[data-lightbox-caption]');
  let opener = null;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lightbox]');
    if (!btn) return;
    opener = btn;
    img.src = btn.dataset.lightbox;
    img.alt = btn.dataset.alt || '';
    cap.textContent = btn.dataset.alt || '';
    dialog.showModal();
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus());
} else {
  // Fallback: open the image directly
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lightbox]');
    if (btn) window.location.href = btn.dataset.lightbox;
  });
}
