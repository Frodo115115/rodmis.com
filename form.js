(() => {
  const form = document.querySelector('#inquiry-form');
  if (!form) return;
  const status = document.querySelector('#form-status');
  // Адрес получателя берём из контактной ссылки на странице — единый источник.
  const TO = (document.querySelector('a.email-link')?.getAttribute('href') || '').replace(/^mailto:/, '').split('?')[0];
  const T = {
    pl: { subject: 'Zapytanie B2B', company: 'Firma', name: 'Imię i nazwisko', email: 'E-mail', phone: 'Telefon', msg: 'Modele i ilości / oferta', ok: 'Gotowe — jeśli program pocztowy się nie otworzył, napisz bezpośrednio na ' + TO + '.', bad: 'Uzupełnij wymagane pola.' },
    en: { subject: 'B2B enquiry', company: 'Company', name: 'Full name', email: 'E-mail', phone: 'Phone', msg: 'Models and quantities / offer', ok: 'Done — if your email app did not open, write to ' + TO + ' directly.', bad: 'Please fill in the required fields.' }
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const t = T[document.documentElement.lang === 'en' ? 'en' : 'pl'];
    let valid = true;
    form.querySelectorAll('[required]').forEach(f => {
      const ok = f.checkValidity() && f.value.trim() !== '';
      f.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    status.classList.toggle('error', !valid);
    if (!valid) { status.textContent = t.bad; form.querySelector('.invalid')?.focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const lines = [t.company + ': ' + d.company, t.name + ': ' + d.name, t.email + ': ' + d.email];
    if (d.phone) lines.push(t.phone + ': ' + d.phone);
    lines.push('', t.msg + ':', d.message);
    status.textContent = t.ok;
    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(t.subject + ' — ' + d.company) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
  form.addEventListener('input', e => e.target.classList?.remove('invalid'));
})();
