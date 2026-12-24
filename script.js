(() => {
  const languageButton = document.querySelector('[data-language-toggle]');
  const translations = [...document.querySelectorAll('[data-en]')];
  const imageTranslations = [...document.querySelectorAll('[data-alt-en]')];
  const labelTranslations = [...document.querySelectorAll('[data-aria-en]')];
  const pageIsNotes = document.body.classList.contains('notes-page');
  let language = 'zh';

  for (const element of translations) element.dataset.zh = element.textContent;
  for (const element of imageTranslations) element.dataset.altZh = element.alt;
  for (const element of labelTranslations) element.dataset.ariaZh = element.getAttribute('aria-label');

  function setLanguage(nextLanguage) {
    language = nextLanguage === 'en' ? 'en' : 'zh';
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    for (const element of translations) element.textContent = element.dataset[language];
    for (const element of imageTranslations) element.alt = language === 'en' ? element.dataset.altEn : element.dataset.altZh;
    for (const element of labelTranslations) element.setAttribute('aria-label', language === 'en' ? element.dataset.ariaEn : element.dataset.ariaZh);
    languageButton.textContent = language === 'zh' ? 'English' : '中文';
    languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
    document.title = pageIsNotes
      ? language === 'zh' ? '研究笔记 · 黄杰' : 'Notes · Jie Huang'
      : language === 'zh' ? '黄杰 · Jie Huang' : 'Jie Huang · 黄杰';
    const description = document.querySelector('meta[name="description"]');
    description.content = pageIsNotes
      ? language === 'zh' ? '黄杰的研究笔记草稿：三维资产、场景生成与具身仿真。' : 'Draft research notes by Jie Huang on 3D assets, scene generation, and embodied simulation.'
      : language === 'zh' ? '黄杰，中国科学院大学硕士研究生。研究兴趣包括三维生成、物理推理与具身智能。' : 'Jie Huang is a master’s student at UCAS working on 3D generation, physical reasoning, and embodied intelligence.';
    const work = document.querySelector('[data-work-title]');
    if (work) {
      document.title = language === 'zh' ? work.dataset.workTitle : work.dataset.workTitleEn;
      description.content = language === 'zh' ? work.dataset.summary : work.dataset.summaryEn;
    }
    for (const link of document.querySelectorAll('a[href]')) {
      const rawHref = link.getAttribute('href');
      if (rawHref.startsWith('#')) continue;
      const target = new URL(rawHref, location.href);
      if (target.protocol !== location.protocol || target.host !== location.host || !target.pathname.endsWith('.html')) continue;
      target.searchParams.set('lang', language);
      link.setAttribute('href', `${target.pathname.split('/').pop()}${target.search}${target.hash}`);
    }
    try { localStorage.setItem('jie-huang-language', language); } catch {}
  }

  languageButton.hidden = false;
  languageButton.addEventListener('click', () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
    try {
      const target = new URL(location.href);
      target.searchParams.set('lang', language);
      history.replaceState(null, '', target);
    } catch {}
  });

  let preferredLanguage = new URLSearchParams(location.search).get('lang');
  if (!preferredLanguage) {
    try { preferredLanguage = localStorage.getItem('jie-huang-language'); } catch {}
  }
  setLanguage(preferredLanguage || 'zh');
  for (const year of document.querySelectorAll('[data-year]')) year.textContent = new Date().getFullYear();
})();
