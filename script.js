(() => {
  const config = window.STORE_CONFIG || {};
  const price = document.getElementById('price');
  if (price && config.priceLabel) price.textContent = config.priceLabel;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded','false');
  }));
  document.querySelectorAll('.buy-button').forEach(button => button.addEventListener('click', () => {
    const url = (window.STORE_CONFIG?.checkoutUrl || '').trim();
    if (url) { window.location.href = url; return; }
    const toast = document.querySelector('.toast');
    toast.textContent = 'To wersja demonstracyjna. Przed sprzedażą dodaj link do płatności w pliku config.js.';
    toast.classList.add('show');
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => toast.classList.remove('show'), 4200);
  }));
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold: .12});
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add('visible'));
})();
