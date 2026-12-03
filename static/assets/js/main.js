// Site-wide behaviour: mobile menu, services dropdown, copyright year.
const desktop = window.matchMedia('(min-width: 960px)');

/* Mobile menu */
const menuBtn = document.querySelector('[data-menu-button]');
const panel = document.querySelector('[data-menu]');
const setMenu = (open, { focus = false } = {}) => {
  if (!menuBtn || !panel) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  if (!open && focus) menuBtn.focus();
};
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (menuBtn?.getAttribute('aria-expanded') === 'true' && !desktop.matches) setMenu(false, { focus: true });
});
document.addEventListener('click', (e) => {
  if (desktop.matches || menuBtn?.getAttribute('aria-expanded') !== 'true') return;
  if (!e.target.closest('[data-header]')) setMenu(false);
});
desktop.addEventListener('change', () => setMenu(false));

/* Services dropdown (disclosure pattern) */
document.querySelectorAll('[data-dropdown]').forEach((item) => {
  const toggle = item.querySelector('.nav__toggle');
  let timer;
  const set = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      e.stopPropagation();
      set(false);
      toggle.focus();
    }
  });
  item.addEventListener('focusout', (e) => {
    if (desktop.matches && !item.contains(e.relatedTarget)) set(false);
  });
  item.addEventListener('mouseenter', () => {
    if (!desktop.matches) return;
    clearTimeout(timer);
    set(true);
  });
  item.addEventListener('mouseleave', () => {
    if (!desktop.matches) return;
    timer = setTimeout(() => set(false), 180);
  });
  document.addEventListener('click', (e) => {
    if (desktop.matches && !item.contains(e.target)) set(false);
  });
  desktop.addEventListener('change', () => set(false));
});

/* Copyright year stays current even on an old build */
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
