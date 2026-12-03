// Accessible before/after comparison. A native range input drives the split,
// so mouse, touch and keyboard (arrows, Home/End, Page Up/Down) all work.
// View buttons offer Before only, After only and Side by side alternatives.
document.querySelectorAll('[data-before-after]').forEach((fig) => {
  const range = fig.querySelector('[data-ba-range]');
  const frame = fig.querySelector('.ba__frame');
  const update = () => {
    const v = Number(range.value);
    frame.style.setProperty('--pos', `${v}%`);
    range.setAttribute('aria-valuetext', `${v}% before photo shown, ${100 - v}% after photo shown`);
  };
  range.addEventListener('input', update);
  update();
  const views = fig.querySelectorAll('[data-ba-view]');
  views.forEach((btn) =>
    btn.addEventListener('click', () => {
      views.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      fig.dataset.view = btn.dataset.baView;
    })
  );
});
