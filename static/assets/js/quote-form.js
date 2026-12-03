/**
 * Quote request form: client-side validation + Netlify Forms submission.
 * The success message is shown ONLY after Netlify confirms it received the
 * submission (HTTP 2xx). Without JavaScript the form posts normally and
 * Netlify redirects to /contact/thank-you/ after it has stored the submission.
 */
const form = document.querySelector('[data-quote-form]');
if (form) initForm(form);

function initForm(form) {
  const summary = document.querySelector('[data-form-summary]');
  const summaryList = document.querySelector('[data-form-summary-list]');
  const errorBox = document.querySelector('[data-form-error]');
  const success = document.querySelector('[data-form-success]');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[data-submit]');
  const submitLabel = form.querySelector('[data-submit-label]');

  const MAX_FILE = 10 * 1024 * 1024; // per photo, before resizing
  const MAX_TOTAL = 7.5 * 1024 * 1024; // Netlify Forms limit is 8 MB per submission
  const RESIZE_OVER = 1.2 * 1024 * 1024;
  const MAX_EDGE = 2000;
  const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
  const OK_EXT = /\.(jpe?g|png|webp|heic|heif)$/i;
  let attempted = false;

  const el = (id) => form.querySelector(`#${id}`);
  const val = (id) => (el(id)?.value || '').trim();
  const digits = (s) => s.replace(/\D/g, '');
  const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  const preferred = () => form.querySelector('input[name="preferred-contact"]:checked')?.value || '';

  /** Returns [{ id, focusId, message }] */
  function validate() {
    const errs = [];
    if (val('name').length < 2) errs.push({ id: 'name', message: 'Enter your full name.' });
    const phone = val('phone');
    const email = val('email');
    if (!phone && !email) {
      errs.push({ id: 'phone', message: 'Enter a phone number or an email address so we can reply.' });
    } else {
      if (phone && (digits(phone).length < 10 || digits(phone).length > 15))
        errs.push({ id: 'phone', message: 'Enter a phone number with area code, like 555 555 0123.' });
      if (email && !emailOk(email)) errs.push({ id: 'email', message: 'Enter an email address in the format name@example.com.' });
      if (preferred() === 'Phone call' && !phone)
        errs.push({ id: 'phone', message: 'You chose phone call as your preferred contact method. Enter a phone number, or choose another method.' });
      if (preferred() === 'Email' && !email)
        errs.push({ id: 'email', message: 'You chose email as your preferred contact method. Enter an email address, or choose another method.' });
    }
    if (val('town').length < 2) errs.push({ id: 'town', message: 'Enter your town or community.' });
    if (!form.querySelector('[data-service-option]:checked'))
      errs.push({ id: 'services', focusId: 'services-first', message: 'Choose at least one service, or “Other / I’m not sure”.' });
    if (val('description').length < 10)
      errs.push({ id: 'description', message: 'Tell us a little about your project (at least a few words).' });
    [1, 2, 3].forEach((n) => {
      const f = el(`photo-${n}`)?.files?.[0];
      if (!f) return;
      if (!(OK_TYPES.includes(f.type) || OK_EXT.test(f.name)))
        errs.push({ id: `photo-${n}`, message: `Photo ${n} must be a JPG, PNG, WebP or HEIC image.` });
      else if (f.size > MAX_FILE) errs.push({ id: `photo-${n}`, message: `Photo ${n} is larger than 10 MB. Choose a smaller photo.` });
    });
    return errs;
  }

  function clearErrors() {
    form.querySelectorAll('.field__error').forEach((p) => { p.hidden = true; p.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
    form.querySelectorAll('.has-error').forEach((f) => f.classList.remove('has-error'));
  }

  function showErrors(errs) {
    clearErrors();
    const seen = new Set();
    errs.forEach((e) => {
      if (seen.has(e.id)) return;
      seen.add(e.id);
      const msg = form.querySelector(`#${e.id}-error`);
      if (msg) { msg.textContent = e.message; msg.hidden = false; }
      const input = el(e.id);
      if (input) {
        input.setAttribute('aria-invalid', 'true');
        const ids = new Set((input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
        ids.add(`${e.id}-error`);
        input.setAttribute('aria-describedby', [...ids].join(' '));
      } else {
        const group = form.querySelector(`[data-group="${e.id}"]`);
        group?.classList.add('has-error');
        group?.querySelectorAll('input').forEach((i) => i.setAttribute('aria-invalid', 'true'));
      }
    });
    return [...seen].map((id) => errs.find((e) => e.id === id));
  }

  function showSummary(errs) {
    summaryList.replaceChildren(
      ...errs.map((e) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${e.focusId || e.id}`;
        a.textContent = e.message;
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          const target = el(e.focusId || e.id);
          target?.focus();
          target?.scrollIntoView({ block: 'center' });
        });
        li.appendChild(a);
        return li;
      })
    );
    summary.hidden = false;
    summary.focus();
  }

  // After the first attempt, clear each error as soon as it is fixed.
  // (New errors are only added on submit, so the layout never jumps under the pointer.)
  const clearFixed = () => {
    if (!attempted) return;
    const still = new Set(validate().map((e) => e.id));
    form.querySelectorAll('.field__error:not([hidden])').forEach((p) => {
      const id = p.id.replace(/-error$/, '');
      if (still.has(id)) return;
      p.hidden = true;
      p.textContent = '';
      el(id)?.removeAttribute('aria-invalid');
      const group = form.querySelector(`[data-group="${id}"]`);
      group?.classList.remove('has-error');
      group?.querySelectorAll('input').forEach((i) => i.removeAttribute('aria-invalid'));
    });
  };
  form.addEventListener('input', clearFixed);
  form.addEventListener('change', clearFixed);

  /** Downscale large JPG/PNG/WebP photos so the whole submission fits Netlify's 8 MB limit. */
  async function preparePhoto(file) {
    const resizable = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
    if (!resizable || typeof createImageBitmap !== 'function') return file;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
      if (scale === 1 && file.size <= RESIZE_OVER) { bmp.close?.(); return file; }
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
      bmp.close?.();
      const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.82));
      if (!blob || blob.size >= file.size) return file;
      return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
    } catch {
      return file;
    }
  }

  const setBusy = (busy) => {
    submit.setAttribute('aria-disabled', String(busy));
    submitLabel.textContent = busy ? 'Sending your request…' : 'Request a Quote';
  };
  let sending = false;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    attempted = true;
    errorBox.hidden = true;
    const errs = showErrors(validate());
    if (errs.length) {
      showSummary(errs);
      return;
    }
    summary.hidden = true;
    sending = true;
    setBusy(true);
    status.textContent = 'Sending your request.';

    try {
      const data = new FormData(form);
      let total = 0;
      for (const n of [1, 2, 3]) {
        const f = el(`photo-${n}`).files[0];
        data.delete(`photo-${n}`);
        if (f) {
          const prepared = await preparePhoto(f);
          total += prepared.size;
          data.append(`photo-${n}`, prepared, prepared.name);
        }
      }
      if (total > MAX_TOTAL) {
        throw Object.assign(new Error('too-large'), {
          userMessage:
            'Your photos are too large to send together (the limit is about 7.5 MB in total). Please remove a photo or choose smaller ones, then try again.',
        });
      }
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 45000);
      const res = await fetch('/', { method: 'POST', body: data, signal: ctrl.signal });
      window.clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      form.hidden = true;
      success.hidden = false;
      success.focus();
      success.scrollIntoView({ block: 'center' });
      status.textContent = '';
    } catch (err) {
      const contact = [form.dataset.phone, form.dataset.email].filter(Boolean).join(' or ');
      errorBox.textContent =
        err.userMessage ||
        `Sorry, your request couldn’t be sent${err.name === 'AbortError' ? ' (the connection timed out)' : ''}. Your details are still here, so please try again in a moment${
          contact ? `, or contact us directly at ${contact}` : ''
        }.`;
      errorBox.hidden = false;
      errorBox.focus();
    } finally {
      sending = false;
      setBusy(false);
    }
  });
}
