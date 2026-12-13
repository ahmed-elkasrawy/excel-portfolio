(() => {
  'use strict';
  const { profile, projects, samples, categories, skills, experience, socials, icons } = PORTFOLIO;
  const root = document.documentElement;
  const byId = (id) => document.getElementById(id);
  let lang = root.lang;
  let currentFilter = 'all';
  let galleryMove = null;
  const words = {
    ar: {
      skip:'تخطَ إلى المحتوى', kicker:'معرض أعمال مهني', work:'استعرض أعمالي', contactMe:'تواصل معي', photo:'لم تُضف صورة شخصية بعد', photoAlt:'الصورة الشخصية',
      nav:'التنقل الرئيسي', home:'الرئيسية', openMenu:'افتح قائمة التنقل', closeMenu:'أغلق قائمة التنقل', switchLanguage:'Switch to English', light:'التبديل إلى الوضع الفاتح', dark:'التبديل إلى الوضع الداكن',
      about:['٠١ / نبذة', 'نبذة عني'], services:['٠٢ / الخدمات', 'كيف أساعدك؟'], skills:['٠٣ / المهارات', 'أدوات العمل'],
      projects:['٠٤ / معرض الأعمال', 'المشاريع', 'تصفّح الأعمال حسب مجالها.'], samples:['٠٥ / لقطات من العمل', 'نماذج Excel', 'ملفات Excel حقيقية بُنيت لهذا المعرض، والأسماء والأرقام توضيحية.'],
      experience:['٠٦ / المسار المهني', 'الخبرة العملية'], contact:['٠٨ / التواصل', 'هل لديك ملف Excel يحتاج إلى ترتيب؟', 'تواصل معي وأخبرني بما تحتاجه.'],
      disciplines:['Microsoft Excel', 'إدخال البيانات', 'المحاسبة'], all:'الكل', filter:'تصفية المشاريع حسب التصنيف', projectEmpty:'لم تُضف مشاريع إلى المعرض بعد.', filterEmpty:'لا توجد مشاريع في هذا التصنيف.', samplesEmpty:'لم تُضف صور من أعمال Excel بعد.', experienceEmpty:'لم تُضف خبرات بعد.', contactsEmpty:'لم تُضف وسائل تواصل بعد.',
      sampleData:'بيانات توضيحية', portfolioDoc:'معرض الأعمال الكامل', download:'تنزيل PDF', downloadFile:'تنزيل ملف Excel', illustrative:'الأسماء والأرقام في النماذج توضيحية.', portfolioPending:'ملف PDF لم يُضف بعد', backTop:'العودة إلى أعلى', view:'تفاصيل المشروع', viewImage:'تكبير الصورة', noImage:'لم تُضف صورة للمشروع بعد', close:'إغلاق', previous:'الصورة السابقة', next:'الصورة التالية', file:'فتح الملف', link:'زيارة الرابط', of:'من', imageError:'تعذّر عرض الصورة.', openExternal:'فتح الصورة بالحجم الأصلي',
    },
    en: {
      skip:'Skip to content', kicker:'Professional portfolio', work:'Explore my work', contactMe:'Get in touch', photo:'Profile photo not added', photoAlt:'Profile photo',
      nav:'Main navigation', home:'Home', openMenu:'Open navigation menu', closeMenu:'Close navigation menu', switchLanguage:'التبديل إلى العربية', light:'Switch to light mode', dark:'Switch to dark mode',
      about:['01 / About', 'About me'], services:['02 / Services', 'How I can help'], skills:['03 / Skills', 'Tools of the trade'],
      projects:['04 / Portfolio', 'Projects', 'Browse projects by category.'], samples:['05 / Screenshots', 'Excel work samples', 'Real Excel workbooks built for this portfolio. Names and figures are illustrative.'],
      experience:['06 / Career', 'Experience'], contact:['08 / Contact', 'Need help with an Excel file?', 'Tell me what you need and how I can help.'],
      disciplines:['Microsoft Excel', 'Data entry', 'Accounting'], all:'All', filter:'Filter projects by category', projectEmpty:'No projects have been added yet.', filterEmpty:'No projects in this category.', samplesEmpty:'No Excel work screenshots have been added yet.', experienceEmpty:'No experience has been added yet.', contactsEmpty:'No contact links have been added yet.',
      sampleData:'Sample data', portfolioDoc:'Full portfolio', download:'Download PDF', downloadFile:'Download Excel file', illustrative:'Sample reports use illustrative names and figures.', portfolioPending:'PDF not added yet', backTop:'Back to top', view:'Project details', viewImage:'Enlarge image', noImage:'No project image added', close:'Close', previous:'Previous image', next:'Next image', file:'Open file', link:'Visit link', of:'of', imageError:'The image couldn’t be displayed.', openExternal:'Open image at full size',
    },
  };
  const text = (value) => typeof value === 'string' ? value : (value?.[lang] || value?.ar || value?.en || '');
  const t = (key) => words[lang][key];
  function node(tag, cls, value) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value) { el.textContent = text(value); el.dir = 'auto'; }
    return el;
  }
  function icon(name, cls) {
    const holder = node('span');
    holder.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${Object.hasOwn(icons, name) ? icons[name] : icons.external}</svg>`;
    const svg = holder.firstChild;
    if (cls) svg.setAttribute('class', cls);
    return svg;
  }
  function labelButton(btn, word, glyph) {
    btn.replaceChildren(icon(glyph));
    btn.setAttribute('aria-label', word);
    btn.title = word;
  }
  function validUrl(value, allowEmail = false) {
    if (typeof value !== 'string' || !value.trim()) return '';
    const raw = value.trim();
    // Permit HTTPS and sibling files in this project. Reject script/data URLs and site-root paths.
    if (allowEmail && /^mailto:[^@\s]+@[^@\s]+$/i.test(raw)) return raw;
    if (/^https:\/\//i.test(raw)) {
      try { const url = new URL(raw); return url.username || url.password ? '' : url.href; } catch { return ''; }
    }
    if (!/^(?:\.\/)?assets\//.test(raw) || /(?:\.\.|[\\\u0000-\u001f]|%2e|%2f|%5c)/i.test(raw)) return '';
    return raw;
  }
  function link(url, label, cls, glyph, newTab = true) {
    const a = node('a', cls);
    a.href = url;
    if (newTab && !url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    if (glyph) a.append(icon(glyph));
    a.append(node('span', '', label));
    return a;
  }
  function downloadFile(url) {
    if (location.protocol === 'file:' || !/^(?:\.\/)?assets\//.test(url) || !/\.(pdf|xlsx)$/i.test(url)) return null;
    const a = link(url, t(/\.xlsx$/i.test(url) ? 'downloadFile' : 'download'), 'btn ghost', 'folder', false);
    a.download = '';
    return a;
  }
  function image(src, alt, lazy = true) {
    const img = node('img');
    img.alt = text(alt);
    img.loading = lazy ? 'lazy' : 'eager';
    img.decoding = 'async';
    img.src = validUrl(src);
    return img;
  }
  function badge(glyph) { const el = node('span', 'card-icon'); el.append(icon(glyph)); return el; }
  function empty(message, glyph) { const el = node('div', 'empty-state'); el.append(badge(glyph), node('p', '', message)); return el; }
  function titleSection(id) {
    const [kicker, title, desc] = t(id);
    const wrap = byId(id + '-head');
    const heading = node('h2', '', title);
    heading.id = id + '-title';
    wrap.className = 'section-head';
    wrap.replaceChildren(node('p', 'eyebrow', kicker), heading);
    if (desc) wrap.append(node('p', '', desc));
  }
  function tags(items) {
    const list = node('div','tags');
    for (const item of items || []) list.append(node('span','tag',item));
    return list;
  }
  const menu = byId('menu'), nav = byId('nav'), dialog = byId('details');
  function setMenu(open, returnFocus = false) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    labelButton(menu, t(open ? 'closeMenu' : 'openMenu'), open ? 'close' : 'menu');
    if (returnFocus) menu.focus();
  }
  function persist(key, value) { try { localStorage.setItem('aq-' + key, value); } catch {} }
  function renderTheme() {
    const light = root.dataset.theme === 'light';
    labelButton(byId('theme'), t(light ? 'dark' : 'light'), light ? 'moon' : 'sun');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7f6f0' : '#0c1413';
  }
  function renderHero() {
    const lines = profile.nameLines?.[lang];
    byId('name').replaceChildren(...(Array.isArray(lines) && lines.join(' ') === text(profile.name) ? lines : [text(profile.name)]).map((part) => node('span', '', part)));
    byId('name').setAttribute('aria-label', text(profile.name));
    byId('role').replaceChildren(...text(profile.role).split('|').map((part, i) => node('span', i ? 'role-part' : '', part.trim())));
    byId('tagline').textContent = text(profile.tagline);
    document.querySelector('.brand-mark').textContent = profile.initials;
    document.querySelector('.brand-name').textContent = text(profile.shortName);
    byId('brand').setAttribute('aria-label', text(profile.shortName) + ', ' + t('home'));
    byId('footer-name').textContent = text(profile.name);
    const photo = byId('photo');
    const display = () => {
      byId('photo').closest('.hero-visual').setAttribute('aria-hidden', 'true');
      photo.replaceChildren(node('span', 'monogram', profile.initials), node('small', '', t('photo')));
    };
    const photoUrl = validUrl(profile.photo);
    if (photoUrl) {
      const img = image(photoUrl, t('photoAlt') + ': ' + text(profile.name), false);
      byId('photo').closest('.hero-visual').removeAttribute('aria-hidden');
      img.addEventListener('error', display, { once: true });
      photo.replaceChildren(img);
    } else display();
    byId('disciplines').replaceChildren(...t('disciplines').map((name, i) => {
      const el = node('div','discipline'); el.append(icon(['grid','entry','cheque'][i]), node('span','',name)); return el;
    }));
  }
  function renderProjects() {
    const buttons = [{ id:'all', title:t('all') }, ...categories];
    const holder = byId('filters');
    // Update pressed state in place so keyboard focus survives a filter change.
    if (holder.dataset.lang !== lang) {
      holder.dataset.lang = lang;
      holder.setAttribute('aria-label', t('filter'));
      holder.replaceChildren(...buttons.map((item) => {
        const button = node('button', 'filter', item.title);
        button.type = 'button'; button.dataset.filter = item.id;
        button.addEventListener('click', () => { currentFilter = item.id; renderProjects(); });
        return button;
      }));
    }
    for (const button of holder.children) button.setAttribute('aria-pressed', String(button.dataset.filter === currentFilter));
    const filtered = projects.filter((project) => currentFilter === 'all' || project.category === currentFilter);
    byId('project-list').replaceChildren(...(filtered.length ? filtered.map((item) => mediaCard(item, 'projects')) : [empty(t(projects.length ? 'filterEmpty' : 'projectEmpty'), 'folder')]));
  }
  function mediaCard(item, type) {
    const article = node('article', 'media-card');
    const source = (item.images || []).find((entry) => validUrl(entry.src));
    const opener = () => openDetails(item, type);
    if (source) {
      const button = node('button','preview'); button.type = 'button';
      button.setAttribute('aria-label', t(type === 'projects' ? 'view' : 'viewImage') + ': ' + text(item.title));
      const img = image(source.src, source.alt || item.title);
      img.addEventListener('error', () => { img.remove(); button.prepend(node('span', '', t('imageError'))); }, { once: true });
      button.append(img, badge('zoom')); button.addEventListener('click', opener); article.append(button);
    } else {
      const unavailable = node('div','no-image',t('noImage')); article.append(unavailable);
    }
    const body = node('div','media-body');
    if (item.sample === true) body.append(node('span','sample-badge',t('sampleData')));
    const category = categories.find(({ id }) => id === item.category);
    if (category) body.append(node('p','eyebrow',category.title));
    body.append(node('h3','',item.title));
    if (item.description) body.append(node('p','',item.description));
    if (item.tools?.length) body.append(tags(item.tools));
    if (type === 'samples') {
      const sampleFile = validUrl(item.file);
      const sampleDownload = sampleFile && downloadFile(sampleFile);
      if (sampleDownload) body.append(sampleDownload);
    }
    if (type === 'projects') {
      const btn = node('button','btn ghost',t('view')); btn.type = 'button';
      btn.setAttribute('aria-label', t('view') + ': ' + text(item.title));
      btn.append(icon('arrow','directional')); btn.addEventListener('click', opener); body.append(btn);
    }
    article.append(body); return article;
  }
  function openDetails(item, type) {
    const body = byId('details-body');
    body.replaceChildren(); galleryMove = null;
    byId('details-label').textContent = t(type)[1];
    const title = node('h2','',item.title); title.id = 'details-title'; body.append(title);
    if (item.sample === true) body.append(node('span','sample-badge',t('sampleData')));
    if (item.details || item.description) body.append(node('p','',item.details || item.description));
    if (item.tools?.length) body.append(tags(item.tools));
    const images = (item.images || []).filter(({ src }) => validUrl(src));
    if (images.length) {
      const gallery = node('div','gallery');
      const figure = node('figure'); gallery.append(figure);
      const controls = node('div','gallery-controls');
      const counter = node('span'); counter.setAttribute('aria-live','polite');
      const previous = node('button','control'), next = node('button','control');
      previous.type = next.type = 'button';
      labelButton(previous,t('previous'),lang === 'ar' ? 'shortRight' : 'shortLeft');
      labelButton(next,t('next'),lang === 'ar' ? 'shortLeft' : 'shortRight');
      let active = 0;
      galleryMove = (change) => show((active + change + images.length) % images.length);
      function show(index) {
        active = index;
        const current = images[index];
        const a = link(validUrl(current.src), t('openExternal'), '');
        a.setAttribute('aria-label', t('openExternal') + ': ' + text(current.alt || item.title));
        const img = image(current.src, current.alt || item.title, false);
        img.addEventListener('error', () => a.replaceChildren(node('p','',t('imageError'))), { once:true });
        a.replaceChildren(img); figure.replaceChildren(a);
        if (current.caption || current.alt) figure.append(node('figcaption','',current.caption || current.alt));
        counter.textContent = `${index+1} ${t('of')} ${images.length}`;
      }
      if (images.length > 1) {
        previous.addEventListener('click', () => galleryMove(-1)); next.addEventListener('click', () => galleryMove(1));
        controls.append(previous, counter, next); gallery.append(controls);
      }
      show(0); body.append(gallery);
    }
    const actions = node('div','actions');
    if (validUrl(item.url)) actions.append(link(validUrl(item.url),t('link'),'btn ghost','external'));
    const file = validUrl(item.file);
    if (file) {
      actions.append(link(file,t('file'),'btn ghost','external'));
      const download = downloadFile(file);
      if (download) actions.append(download);
    }

    if (actions.children.length) body.append(actions);
    dialog.showModal(); dialog.scrollTop = 0; dialog.querySelector('[data-close]').focus();
  }
  function careerCard(item) {
    const card = node('article','card career-card');
    if (item.date) card.append(node('p','date-line',item.date));
    card.append(node('h3','',item.title));
    if (item.organization) card.append(node('p','employer',item.organization));
    if (item.description) card.append(node('p','',item.description));
    if (validUrl(item.file)) card.append(link(validUrl(item.file),t('file'),'btn ghost','external'));
    return card;
  }
  function render() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
    document.querySelector('.filled').append(icon('arrow','directional'));
    const pageTitle = text(profile.name) + ' | ' + text(profile.role);
    document.title = pageTitle;
    document.querySelector('meta[name="description"]').content = text(profile.about);
    document.querySelector('meta[property="og:title"]').content = pageTitle;
    document.querySelector('meta[property="og:site_name"]').content = text(profile.name);
    document.querySelector('meta[property="og:image:alt"]').content = text(profile.name);
    document.querySelector('meta[property="og:description"]').content = text(profile.tagline);
    document.querySelector('meta[property="og:locale"]').content = lang === 'ar' ? 'ar_EG' : 'en_US';
    document.querySelector('meta[property="og:locale:alternate"]').content = lang === 'ar' ? 'en_US' : 'ar_EG';
    byId('language').textContent = lang === 'ar' ? 'EN' : 'عربي';
    byId('language').setAttribute('aria-label', t('switchLanguage'));
    byId('language').lang = lang === 'ar' ? 'en' : 'ar';
    nav.setAttribute('aria-label',t('nav'));
    nav.replaceChildren(...[[ 'about', lang === 'ar' ? 'عني' : 'About' ], [ 'services', lang === 'ar' ? 'الخدمات' : 'Services' ], [ 'skills', lang === 'ar' ? 'المهارات' : 'Skills' ], [ 'projects', lang === 'ar' ? 'أعمالي' : 'Portfolio' ], [ 'career', lang === 'ar' ? 'الخبرة' : 'Experience' ], [ 'contact', lang === 'ar' ? 'التواصل' : 'Contact' ]].map(([id,label]) => {
      const el = link('#' + id,label,'','',false);
      el.addEventListener('click', () => { setMenu(false, menu.offsetParent !== null); });
      return el;
    }));
    setMenu(false); renderTheme(); renderHero();
    for (const id of ['about','services','skills','projects','samples','experience','contact']) titleSection(id);
    byId('about-body').replaceChildren(node('p','lead',profile.about),node('p','',profile.approach));
    byId('service-list').replaceChildren(...profile.services.map(({icon:glyph,title,description}) => {
      const card = node('article','card service-card'); card.append(badge(glyph),node('h3','',title),node('p','',description)); return card;
    }));
    byId('skill-list').replaceChildren(...skills.map(({icon:glyph,title,items}) => {
      const card = node('article','card'); card.append(badge(glyph),node('h3','',title),tags(items)); return card;
    }));
    renderProjects();
    const pdfArea = byId('portfolio-pdf');
    const pdf = validUrl(profile.portfolioFile);
    pdfArea.replaceChildren();
    if (pdf) {
      const panel = node('div','pdf-panel');
      const summary = node('div');
      summary.append(node('h3','',t('portfolioDoc')),node('p','',t('illustrative')));
      const actions = node('div','actions');
      actions.append(link(pdf,t('file'),'btn ghost','external'));
      const download = downloadFile(pdf);
      if (download) actions.append(download);
      panel.append(summary,actions); pdfArea.append(panel);
    } else {
      pdfArea.append(empty(t('portfolioDoc') + ': ' + t('portfolioPending'),'folder'));
    }

    byId('sample-list').replaceChildren(...(samples.length ? samples.map((item) => mediaCard(item,'samples')) : [empty(t('samplesEmpty'),'photo')]));
    byId('experience-list').replaceChildren(...(experience.length ? experience.map(careerCard) : [empty(t('experienceEmpty'),'brief')]));
    const available = socials.filter(({url}) => validUrl(url,true));
    byId('social-list').replaceChildren(...(available.length ? available.map(({id,title,url}) => {
      const a = link(validUrl(url,true), title, 'social', Object.hasOwn(icons,id) ? id : 'grid'); a.append(icon('external')); return a;
    }) : [empty(t('contactsEmpty'),'mail')]));
    labelButton(byId('back-top'), t('backTop'), 'up');
    labelButton(dialog.querySelector('[data-close]'), t('close'), 'close');
  }
  byId('language').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar'; persist('lang',lang);
    if (location.protocol !== 'file:') {
      const url = new URL(location.href); url.searchParams.set('lang',lang); history.replaceState(null,'',url.href);
    }
    render();
  });
  byId('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    persist('theme',root.dataset.theme); renderTheme();
  });
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (event) => {
    if (menu.getAttribute('aria-expanded') === 'true' && !event.composedPath().includes(menu) && !event.composedPath().includes(nav)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false,true);
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('keydown', (event) => {
    if (!galleryMove || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault(); galleryMove((event.key === 'ArrowRight' ? 1 : -1) * (lang === 'ar' ? -1 : 1));
  });
  addEventListener('scroll', () => { byId('back-top').hidden = scrollY < 720; }, { passive:true });
  render();
  for (const id of ['language','theme','menu']) byId(id).hidden = false;
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('animate'); observer.unobserve(entry.target); }
    }, { threshold:.1 });
    for (const el of document.querySelectorAll('main .section-head')) { el.classList.add('reveal'); observer.observe(el); }
  }
})();
