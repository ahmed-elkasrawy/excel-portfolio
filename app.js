/* =========================================================
   Ahmed Elkasrawy — portfolio behaviour
   Rendering, language, theme, scroll reveals, details dialog.
   ========================================================= */
(() => {
  'use strict';

  const P = window.PORTFOLIO || {};
  const profile = P.profile || {};
  const projects = P.projects || [];
  const samples = P.samples || [];
  const categories = P.categories || [];
  const skills = P.skills || [];
  const experience = P.experience || [];
  const socials = P.socials || [];
  const icons = P.icons || {};

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = (value) => (value && typeof value === 'object' ? (value[lang] ?? value.ar ?? value.en ?? '') : (value ?? ''));

  let lang = root.lang === 'ar' ? 'ar' : 'en';
  let filter = 'all';
  let gallery = null;
  let observer = null;
  let navObserver = null;

  /* ---------------- Words ---------------- */
  const WORDS = {
    en: {
      skip: 'Skip to content', menu: 'Menu', 'nav.label': 'Main navigation', 'menu.open': 'Open navigation menu', 'menu.close': 'Close navigation menu',
      'brand.role': 'Data entry · Accounting · Excel', home: 'Home',
      'nav.work': 'Work', 'nav.samples': 'Samples', 'nav.services': 'Services', 'nav.about': 'About', 'nav.experience': 'Experience', 'nav.contact': 'Contact',
      'hero.hello': 'Hello, I’m', 'hero.cta.work': 'Explore my work', 'hero.cta.talk': 'Get in touch',
      'hero.badge.num': 'Since', 'hero.badge.label': '2023', 'hero.scroll': 'Scroll',
      'projects.kicker': 'Portfolio', 'projects.title': 'Projects',
      'projects.desc': 'Excel work built for this portfolio. Names and figures are illustrative.',
      'samples.kicker': 'Screenshots', 'samples.title': 'Excel work samples',
      'samples.desc': 'Real Excel workbooks built for this portfolio, with the files ready to download. Names and figures are illustrative.',
      'services.kicker': 'Services', 'services.title': 'How I can help', 'services.desc': '',
      'about.kicker': 'About', 'about.title': 'About me',
      'experience.kicker': 'Career', 'experience.title': 'Experience',
      'contact.kicker': 'Contact', 'contact.title': 'Need help with an Excel file?',
      'contact.desc': 'Tell me what you need and how I can help.', 'contact.cta': 'Message me on WhatsApp',
      'filters.label': 'Filter projects by category', 'filters.all': 'All',
      sample: 'Sample data', view: 'View details', downloadExcel: 'Download Excel', openFile: 'Open file', downloadPdf: 'Download PDF',
      'pdf.title': 'Full portfolio', 'pdf.desc': 'The sample reports in this portfolio as one PDF file.',
      'cv.title': 'CV', 'cv.desc': 'My CV as a PDF file, ready to send.',
      'tools.label': 'Tools of the trade',
      'modal.close': 'Close', of: 'of', prev: 'Previous image', next: 'Next image', openFull: 'Open full size',
      'empty.projects': 'No projects have been added yet.', 'empty.filter': 'No projects in this category.',
      'empty.samples': 'No work samples have been added yet.', 'empty.contact': 'No contact links have been added yet.',
      'footer.rights': 'All rights reserved.', 'footer.top': 'Back to top',
      'theme.toDark': 'Switch to dark mode', 'theme.toLight': 'Switch to light mode', 'lang.switch': 'التبديل إلى العربية',
      'disciplines': ['Microsoft Excel', 'Data entry', 'Accounting'],
    },
    ar: {
      skip: 'تخطَ إلى المحتوى', menu: 'القائمة', 'nav.label': 'التنقل الرئيسي', 'menu.open': 'افتح قائمة التنقل', 'menu.close': 'أغلق قائمة التنقل',
      'brand.role': 'إدخال بيانات · محاسبة · Excel', home: 'الرئيسية',
      'nav.work': 'الأعمال', 'nav.samples': 'نماذج العمل', 'nav.services': 'الخدمات', 'nav.about': 'عني', 'nav.experience': 'الخبرة', 'nav.contact': 'التواصل',
      'hero.hello': 'أهلًا، أنا', 'hero.cta.work': 'استعرض أعمالي', 'hero.cta.talk': 'تواصل معي',
      'hero.badge.num': 'منذ', 'hero.badge.label': '2023', 'hero.scroll': 'انزل',
      'projects.kicker': 'معرض الأعمال', 'projects.title': 'المشاريع',
      'projects.desc': 'أعمال Excel بُنيت لهذا المعرض. الأسماء والأرقام توضيحية.',
      'samples.kicker': 'لقطات من العمل', 'samples.title': 'نماذج Excel',
      'samples.desc': 'ملفات Excel حقيقية بُنيت لهذا المعرض، وكل ملف جاهز للتنزيل. الأسماء والأرقام توضيحية.',
      'services.kicker': 'الخدمات', 'services.title': 'كيف أساعدك', 'services.desc': '',
      'about.kicker': 'نبذة', 'about.title': 'نبذة عني',
      'experience.kicker': 'المسار المهني', 'experience.title': 'الخبرة العملية',
      'contact.kicker': 'التواصل', 'contact.title': 'هل لديك ملف Excel يحتاج إلى ترتيب؟',
      'contact.desc': 'تواصل معي وأخبرني بما تحتاجه.', 'contact.cta': 'راسلني على واتساب',
      'filters.label': 'تصفية المشاريع حسب التصنيف', 'filters.all': 'الكل',
      sample: 'بيانات توضيحية', view: 'التفاصيل', downloadExcel: 'تنزيل ملف Excel', openFile: 'فتح الملف', downloadPdf: 'تنزيل PDF',
      'pdf.title': 'معرض الأعمال الكامل', 'pdf.desc': 'نماذج التقارير الموجودة في هذا المعرض في ملف PDF واحد.',
      'cv.title': 'السيرة الذاتية', 'cv.desc': 'السيرة الذاتية في ملف PDF جاهز للإرسال.',
      'tools.label': 'أدوات العمل',
      'modal.close': 'إغلاق', of: 'من', prev: 'الصورة السابقة', next: 'الصورة التالية', openFull: 'فتح بالحجم الأصلي',
      'empty.projects': 'لم تُضف مشاريع إلى المعرض بعد.', 'empty.filter': 'لا توجد مشاريع في هذا التصنيف.',
      'empty.samples': 'لم تُضف نماذج عمل بعد.', 'empty.contact': 'لم تُضف وسائل تواصل بعد.',
      'footer.rights': 'جميع الحقوق محفوظة.', 'footer.top': 'العودة إلى أعلى',
      'theme.toDark': 'التبديل إلى الوضع الداكن', 'theme.toLight': 'التبديل إلى الوضع الفاتح', 'lang.switch': 'Switch to English',
      'disciplines': ['Microsoft Excel', 'إدخال البيانات', 'المحاسبة'],
    },
  };
  const t = (key) => (WORDS[lang] && WORDS[lang][key]) ?? WORDS.en[key] ?? '';

  /* ---------------- Helpers ---------------- */
  function svg(name, cls) {
    const frag = Object.prototype.hasOwnProperty.call(icons, name) ? icons[name] : icons.external;
    return `<svg viewBox="0 0 24 24" class="${cls || ''}" aria-hidden="true" focusable="false">${frag}</svg>`;
  }
  function validUrl(value, allowMail) {
    if (typeof value !== 'string' || !value.trim()) return '';
    const raw = value.trim();
    if (allowMail && /^mailto:[^@\s]+@[^@\s]+$/i.test(raw)) return raw;
    if (/^https:\/\//i.test(raw)) {
      try { const u = new URL(raw); return u.username || u.password ? '' : u.href; } catch { return ''; }
    }
    if (!/^(?:\.\/)?assets\//.test(raw) || /(?:\.\.|[\\\u0000-\u001f]|%2e|%2f|%5c)/i.test(raw)) return '';
    return raw;
  }
  const isPdf = (url) => /\.pdf$/i.test(url);
  const isSheet = (url) => /\.xlsx$/i.test(url);

  function downloadLink(url, label) {
    const file = validUrl(url);
    if (!file) return '';
    return `<a class="btn btn--primary btn--sm" href="${esc(file)}" download>${svg('folder')}<span>${esc(label || (isSheet(file) ? t('downloadExcel') : t('downloadPdf')))}</span></a>`;
  }
  function openLink(url, label) {
    const file = validUrl(url);
    if (!file) return '';
    return `<a class="btn btn--ghost btn--sm" href="${esc(file)}" target="_blank" rel="noopener">${svg('external')}<span>${esc(label || t('openFile'))}</span></a>`;
  }
  function tags(list) {
    if (!list || !list.length) return '';
    return `<ul class="tags">${list.map((item) => `<li class="tag">${esc(L(item))}</li>`).join('')}</ul>`;
  }

  /* ---------------- Header, hero, socials ---------------- */
  const NAV = [['projects', 'nav.work'], ['samples', 'nav.samples'], ['services', 'nav.services'], ['about', 'nav.about'], ['experience', 'nav.experience'], ['contact', 'nav.contact']];

  function socialItems(includeContactOnly) {
    return socials.filter((item) => validUrl(item.url, true) && (includeContactOnly || !item.contactOnly));
  }
  function socialHTML(item) {
    const glyph = Object.prototype.hasOwnProperty.call(icons, item.id) ? item.id : 'grid';
    return `<a class="social" href="${esc(validUrl(item.url, true))}" target="_blank" rel="noopener" aria-label="${esc(L(item.title))}">${svg(glyph)}</a>`;
  }

  function renderHeader() {
    $('#identity').setAttribute('aria-label', `${L(profile.shortName) || L(profile.name)}, ${t('home')}`);
    $('#identityName').textContent = L(profile.shortName) || L(profile.name);
    $('#nav').setAttribute('aria-label', t('nav.label'));
    const menuNav = $('#menu .menu__nav');
    if (menuNav) menuNav.setAttribute('aria-label', t('nav.label'));
    $('#nav').innerHTML = `<ul class="nav__list">${NAV.map(([id, key]) => `<li><a href="#${id}" data-nav="${id}">${esc(t(key))}</a></li>`).join('')}</ul>`;
    $('#menu-list').innerHTML = NAV.map(([id, key], i) => `<li><a href="#${id}"><small>0${i + 1}</small>${esc(t(key))}</a></li>`).join('');
    const socialsHTML = socialItems().map(socialHTML).join('');
    $('#heroSocials').innerHTML = socialsHTML;
    $('#menu-socials').innerHTML = socialsHTML;
    $('#year').textContent = String(new Date().getFullYear());
    $('#footer-name').textContent = L(profile.name);
  }

  function renderHero() {
    const lines = (profile.nameLines && profile.nameLines[lang]) || [L(profile.name)];
    const name = L(profile.name);
    $('#heroName').innerHTML = lines.filter(Boolean).map((line) => `<span class="split">${esc(line)}</span>`).join('');
    $('#heroName').setAttribute('aria-label', name);
    $('#heroRole').textContent = String(L(profile.role)).split('|').map((part) => part.trim()).filter(Boolean).join(' · ');
    $('#heroLead').textContent = L(profile.tagline);
    $('#heroPhoto').alt = name;
    $('#disciplines').innerHTML = t('disciplines').map((label, i) => `<li>${svg(['grid', 'entry', 'cheque'][i] || 'grid')}<span>${esc(label)}</span></li>`).join('');
  }

  /* ---------------- Sections ---------------- */
  function cardHTML(item, kind, index) {
    const image = (item.images || []).map((im) => ({ ...im, src: validUrl(im.src) })).find((im) => im.src);
    const category = categories.find((c) => c.id === item.category);
    const isSample = kind === 'samples';
    const openAttrs = `data-open="${esc(item.id)}" data-kind="${kind}"`;
    return `<article class="card reveal" style="--d:${(index % 2) * 0.08}s">
      <button class="card__media" type="button" ${openAttrs} aria-label="${esc(`${t('view')}: ${L(item.title)}`)}">
        ${image ? `<img src="${esc(image.src)}" alt="${esc(L(image.alt) || L(item.title))}" width="1600" height="1000" loading="lazy" decoding="async">` : ''}
        ${item.sample === true ? `<span class="card__tag">${esc(t('sample'))}</span>` : ''}
        <span class="card__zoom" aria-hidden="true">${svg('zoom')}</span>
      </button>
      <div class="card__body">
        ${category ? `<p class="card__eyebrow">${esc(L(category.title))}</p>` : ''}
        <h3 class="card__title">${esc(L(item.title))}</h3>
        ${item.description ? `<p class="card__desc">${esc(L(item.description))}</p>` : ''}
        ${tags(item.tools)}
        <div class="card__actions">
          <button class="btn btn--ghost btn--sm" type="button" ${openAttrs}>${svg('arrow')}<span>${esc(t('view'))}</span></button>
          ${isSample ? downloadLink(item.file) : ''}
        </div>
      </div>
    </article>`;
  }

  function renderProjects() {
    const holder = $('#filters');
    const buttons = [{ id: 'all', title: t('filters.all') }].concat(categories.map((c) => ({ id: c.id, title: L(c.title) })));
    holder.setAttribute('aria-label', t('filters.label'));
    holder.innerHTML = buttons.map((item) => `<button class="filter" type="button" data-filter="${esc(item.id)}" aria-pressed="${item.id === filter}">${esc(item.title)}</button>`).join('');
    const list = projects.filter((item) => filter === 'all' || item.category === filter);
    $('#project-list').innerHTML = list.length
      ? list.map((item, i) => cardHTML(item, 'projects', i)).join('')
      : `<p class="section-head__desc">${esc(t(projects.length ? 'empty.filter' : 'empty.projects'))}</p>`;
  }

  function renderSamples() {
    $('#sample-list').innerHTML = samples.length
      ? samples.map((item, i) => cardHTML(item, 'samples', i)).join('')
      : `<p class="section-head__desc">${esc(t('empty.samples'))}</p>`;
  }

  function renderServices() {
    const list = profile.services || [];
    $('#service-list').innerHTML = list.map((item, i) => `<article class="service reveal" style="--d:${(i % 3) * 0.08}s">
      <span class="service__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="service__icon">${svg(item.icon || 'grid')}</span>
      <h3>${esc(L(item.title))}</h3>
      <p>${esc(L(item.description))}</p>
    </article>`).join('');
    const seen = new Set();
    const tools = [];
    for (const group of skills) for (const item of group.items || []) {
      const label = L(item);
      if (label && !seen.has(label)) { seen.add(label); tools.push(label); }
    }
    $('#tools-list').innerHTML = tools.map((label) => `<li>${esc(label)}</li>`).join('');
  }

  function renderAbout() {
    $('#aboutLead').textContent = L(profile.about);
    $('#aboutApproach').textContent = L(profile.approach);
    const cv = validUrl(profile.cvFile);
    const file = validUrl(profile.portfolioFile);
    const cards = [];
    if (cv) cards.push(`<div class="side-card">
      <span class="pdf-panel__icon">${svg('brief')}</span>
      <h3>${esc(t('cv.title'))}</h3>
      <p>${esc(t('cv.desc'))}</p>
      <div class="side-card__actions">
        <a class="btn btn--primary btn--sm" href="${esc(cv)}" download>${svg('folder')}<span>${esc(t('downloadPdf'))}</span></a>
        ${openLink(cv)}
      </div>
    </div>`);
    if (file) cards.push(`<div class="side-card">
      <span class="pdf-panel__icon">${svg('folder')}</span>
      <h3>${esc(t('pdf.title'))}</h3>
      <p>${esc(t('pdf.desc'))}</p>
      <div class="side-card__actions">${downloadLink(file)}${openLink(file)}</div>
    </div>`);
    $('#about-side').innerHTML = cards.join('');
  }

  function renderExperience() {
    $('#experience-list').innerHTML = experience.map((item, i) => `<li class="reveal" style="--d:${i * 0.08}s">
      ${item.date ? `<p class="timeline__period">${esc(L(item.date))}</p>` : ''}
      <p class="timeline__role">${esc(L(item.title))}</p>
      ${item.organization ? `<p class="timeline__org">${esc(L(item.organization))}</p>` : ''}
      ${item.description ? `<p class="timeline__desc">${esc(L(item.description))}</p>` : ''}
    </li>`).join('');
  }

  function renderContact() {
    const items = socialItems(true);
    $('#contact-grid').innerHTML = items.length ? items.map((item) => {
      const glyph = Object.prototype.hasOwnProperty.call(icons, item.id) ? item.id : 'grid';
      let host = '';
      const href = validUrl(item.url, true);
      if (/^mailto:/i.test(href)) host = href.slice(7);
      else { try { host = new URL(href).hostname.replace(/^www\./, ''); } catch { host = ''; } }
      return `<a class="contact-card" href="${esc(validUrl(item.url, true))}" target="_blank" rel="noopener">
        <span class="contact-card__icon">${svg(glyph)}</span>
        <span><span class="contact-card__label">${esc(L(item.title))}</span><span class="contact-card__sub">${esc(host)}</span></span>
      </a>`;
    }).join('') : `<p class="section-head__desc">${esc(t('empty.contact'))}</p>`;
    const whatsapp = items.find((item) => item.id === 'whatsapp');
    const cta = $('#wa-cta');
    if (whatsapp) { cta.href = validUrl(whatsapp.url, true); cta.hidden = false; }
    else cta.hidden = true;
  }

  /* ---------------- Text, split, reveal ---------------- */
  function applyText() {
    for (const el of $$('[data-t]')) el.textContent = t(el.dataset.t);
    for (const el of $$('[data-t-aria]')) el.setAttribute('aria-label', t(el.dataset.tAria));
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${L(profile.name)} | ${String(L(profile.role)).split('|').map((s) => s.trim()).join(' · ')}`;
    const desc = $('meta[name="description"]');
    if (desc) desc.content = L(profile.about);
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = L(profile.tagline);
    const ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = lang === 'ar' ? 'ar_EG' : 'en_US';
    const ogAlt = $('meta[property="og:locale:alternate"]');
    if (ogAlt) ogAlt.content = lang === 'ar' ? 'en_US' : 'ar_EG';
    $('#lang').textContent = lang === 'ar' ? 'EN' : 'عربي';
    $('#menu-lang').textContent = lang === 'ar' ? 'EN' : 'عربي';
    $('#lang').setAttribute('aria-label', t('lang.switch'));
    $('#menu-lang').setAttribute('aria-label', t('lang.switch'));
  }

  function splitAll() {
    for (const el of $$('.split')) {
      const text = (el.textContent || '').trim();
      if (!text) continue;
      el.setAttribute('aria-label', text);
      el.innerHTML = text.split(/\s+/).map((word, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(word)}</span></span>`).join(' ');
      el.classList.remove('is-in');
    }
  }

  function observeReveals() {
    const items = $$('.reveal, .split').filter((el) => !el.classList.contains('is-in'));
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
        }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    }
    const fold = window.innerHeight * 0.96;
    const inView = [];
    const rest = [];
    for (const el of items) {
      const rect = el.getBoundingClientRect();
      (rect.top < fold && rect.bottom > 0 ? inView : rest).push(el);
    }
    rest.forEach((el) => observer.observe(el));
    if (inView.length) requestAnimationFrame(() => requestAnimationFrame(() => inView.forEach((el) => el.classList.add('is-in'))));
  }

  function observeNav() {
    if (!('IntersectionObserver' in window)) return;
    if (navObserver) navObserver.disconnect();
    const links = $$('#nav a');
    const setActive = (id) => links.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
    navObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    for (const [id] of NAV) { const section = document.getElementById(id); if (section) navObserver.observe(section); }
  }

  /* ---------------- Details dialog ---------------- */
  const dialog = $('#details');
  const dialogBody = $('#details-body');

  function renderGallery() {
    const slot = $('#gallery-slot');
    if (!slot || !gallery || !gallery.images.length) return;
    const image = gallery.images[gallery.i];
    const total = gallery.images.length;
    slot.innerHTML = `<div class="gallery">
      <figure>
        <a href="${esc(image.src)}" target="_blank" rel="noopener" aria-label="${esc(`${t('openFull')}: ${L(image.alt) || gallery.title}`)}">
          <img src="${esc(image.src)}" alt="${esc(L(image.alt) || gallery.title)}" width="1600" height="1000" decoding="async">
        </a>
        ${(image.alt || image.caption) ? `<figcaption>${esc(L(image.caption) || L(image.alt))}</figcaption>` : ''}
      </figure>
      ${total > 1 ? `<div class="gallery__controls">
        <button class="gallery__btn" type="button" data-gallery="-1" aria-label="${esc(t('prev'))}">${svg('shortLeft')}</button>
        <span class="gallery__count" aria-live="polite">${gallery.i + 1} ${esc(t('of'))} ${total}</span>
        <button class="gallery__btn" type="button" data-gallery="1" aria-label="${esc(t('next'))}">${svg('shortRight')}</button>
      </div>` : ''}
    </div>`;
  }

  function openDetails(id, kind) {
    const list = kind === 'samples' ? samples : projects;
    const item = list.find((entry) => entry.id === id);
    if (!item) return;
    const category = categories.find((c) => c.id === item.category);
    const images = (item.images || []).map((im) => ({ ...im, src: validUrl(im.src) })).filter((im) => im.src);
    gallery = { images, i: 0, title: L(item.title) };
    $('#details-label').textContent = kind === 'samples' ? t('samples.title') : t('projects.title');
    dialogBody.innerHTML = `
      ${category ? `<p class="card__eyebrow">${esc(L(category.title))}</p>` : ''}
      <h2 id="details-title">${esc(L(item.title))}</h2>
      ${item.sample === true ? `<p class="details__note">${esc(t('sample'))}</p>` : ''}
      <p>${esc(L(item.details || item.description))}</p>
      ${tags(item.tools)}
      <div id="gallery-slot"></div>
      <div class="details__actions">${openLink(item.file)}${downloadLink(item.file)}${item.url ? openLink(item.url, t('openFile')) : ''}</div>`;
    renderGallery();
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('is-locked');
    dialog.querySelector('.details__scroll').scrollTop = 0;
  }

  function closeDetails() {
    if (!dialog.open) return;
    dialog.close();
    document.body.classList.remove('is-locked');
    gallery = null;
  }

  /* ---------------- Theme ---------------- */
  function setTheme(next) {
    root.dataset.theme = next;
    try { localStorage.setItem('aq-theme', next); } catch {}
    const button = $('#theme');
    button.innerHTML = svg(next === 'dark' ? 'sun' : 'moon');
    button.setAttribute('aria-label', t(next === 'dark' ? 'theme.toLight' : 'theme.toDark'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = next === 'dark' ? '#0c1413' : '#0F3B2E';
  }

  /* ---------------- Language ---------------- */
  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem('aq-lang', lang); } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.href);
    }
    closeDetails();
    render();
  }

  /* ---------------- Menu ---------------- */
  const burger = $('#burger');
  const menu = $('#menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    menu.hidden = !open;
    document.body.classList.toggle('is-locked', open);
    if (open) { const first = menu.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  }

  /* ---------------- Render everything ---------------- */
  function render() {
    applyText();
    renderHeader();
    renderHero();
    renderProjects();
    renderSamples();
    renderServices();
    renderAbout();
    renderExperience();
    renderContact();
    splitAll();
    setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    observeReveals();
    observeNav();
  }

  /* ---------------- Events ---------------- */
  function bindEvents() {
    $('#lang').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
    $('#menu-lang').addEventListener('click', () => { setMenu(false); setLang(lang === 'ar' ? 'en' : 'ar'); });
    $('#theme').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });

    $('#filters').addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      filter = button.dataset.filter;
      for (const el of $$('#filters .filter')) el.setAttribute('aria-pressed', String(el.dataset.filter === filter));
      const list = projects.filter((item) => filter === 'all' || item.category === filter);
      $('#project-list').innerHTML = list.length
        ? list.map((item, i) => cardHTML(item, 'projects', i)).join('')
        : `<p class="section-head__desc">${esc(t('empty.filter'))}</p>`;
      splitAll();
      observeReveals();
    });

    document.addEventListener('click', (event) => {
      const opener = event.target.closest('[data-open]');
      if (opener) { openDetails(opener.dataset.open, opener.dataset.kind); return; }
      const step = event.target.closest('[data-gallery]');
      if (step && gallery && gallery.images.length > 1) {
        const total = gallery.images.length;
        gallery.i = (gallery.i + Number(step.dataset.gallery) + total) % total;
        renderGallery();
      }
    });

    $('#details-close').addEventListener('click', closeDetails);
    dialog.addEventListener('click', (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) closeDetails();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('is-locked'));

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
    });

    let ticking = false;
    const header = $('#header');
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
        if (window.scrollY < 140) for (const a of $$('#nav a')) a.classList.remove('is-active');
        ticking = false;
      });
    }, { passive: true });

    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) $$('.reveal, .split').forEach((el) => el.classList.add('is-in'));
      else observeReveals();
    });
  }

  /* ---------------- Boot ---------------- */
  render();
  bindEvents();
  header_scroll_initial();
  function header_scroll_initial() { $('#header').classList.toggle('is-scrolled', window.scrollY > 24); }
})();
