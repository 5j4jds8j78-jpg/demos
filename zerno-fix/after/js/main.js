// Мобільне меню: бургер, клік по пункту, Esc і клік поза панеллю закривають
var toggle = document.querySelector('.menu-toggle');
var nav = document.getElementById('menu');
function setMenu(open, returnFocus) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  if (!open && returnFocus) toggle.focus();
}
if (toggle && nav) {
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false, true); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
}

// Кнопка «Забронювати» в картці залу підставляє зал у форму
document.querySelectorAll('[data-hall]').forEach(function (a) {
  a.addEventListener('click', function () { var s = document.getElementById('f-hall'); if (s) s.value = a.dataset.hall; });
});

// Форма бронювання: перевірка на клієнті. Відправка — демо (на сайті підключається пошта/Telegram/CRM)
var form = document.getElementById('booking');
if (form) {
  var date = document.getElementById('f-date');
  // локальна дата (не UTC), щоб уночі «сьогодні» не ставало «вчора»
  var now = new Date();
  var today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  date.min = today;
  function check(id, ok) {
    var input = document.getElementById('f-' + id), err = document.getElementById('e-' + id);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', 'e-' + id);
    err.hidden = ok;
    return ok;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = form.phone.value.replace(/[\s()-]/g, '');
    var ok = [
      check('name', form.name.value.trim().length >= 2),
      check('phone', /^\+?380\d{9}$/.test(phone) || /^0\d{9}$/.test(phone)),
      check('date', !!form.date.value && form.date.value >= today)
    ];
    if (ok.indexOf(false) !== -1) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    document.getElementById('booking-ok').hidden = false;
    form.querySelector('button[type="submit"]').disabled = true;
  });
}

// Нижня панель «Забронювати / Подзвонити» ховається, коли форма вже на екрані
var cta = document.querySelector('.mobile-cta'), contacts = document.getElementById('kontakty');
if (cta && contacts && 'IntersectionObserver' in window) {
  new IntersectionObserver(function (en) { cta.classList.toggle('is-hidden', en[0].isIntersecting); }, { threshold: 0.15 }).observe(contacts);
}
