/* Saved language and theme, applied before the page paints (no flash). */
(() => {
  const saved = (key) => { try { return localStorage.getItem('aq-' + key); } catch { return null; } };
  const params = new URLSearchParams(location.search);
  const langParam = params.get('lang');
  const themeParam = params.get('theme');
  const lang = langParam === 'ar' || langParam === 'en' ? langParam : (saved('lang') === 'ar' ? 'ar' : 'en');
  const theme = themeParam === 'dark' || themeParam === 'light' ? themeParam : (saved('theme') === 'dark' ? 'dark' : 'light');
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.dataset.theme = theme;
  root.classList.add('js');
})();
