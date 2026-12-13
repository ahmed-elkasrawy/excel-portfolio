(() => {
  const saved = (key) => { try { return localStorage.getItem('aq-' + key); } catch { return null; } };
  const requested = new URLSearchParams(location.search).get('lang');
  const lang = ['ar', 'en'].includes(requested) ? requested : saved('lang');
  document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = saved('theme') === 'light' ? 'light' : 'dark';
})();
