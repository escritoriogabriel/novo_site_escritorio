(() => {
  'use strict';
  const config = window.SITE_CONFIG || {};
  const phone = config.whatsappNumber || '5547988670233';
  const consentKey = 'gc-analytics-consent';

  const encodeMessage = (area, situation) => {
    const areaLabel = area === 'geral' ? 'atendimento geral' : area;
    return `Olá, Dr. Gabriel, tudo bem?\nVim pelo site e tenho uma questão relacionada a ${situation}... [${areaLabel}]`;
  };

  const track = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
  };

  const loadScript = (src, id) => {
    if (document.getElementById(id)) return;
    const script = document.createElement('script');
    script.async = true; script.src = src; script.id = id;
    document.head.appendChild(script);
  };

  const initAnalytics = () => {
    if (!config.gaMeasurementId) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', config.gaMeasurementId, { anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.gaMeasurementId)}`, 'ga4-script');
    if (config.googleAdsId) window.gtag('config', config.googleAdsId);
    if (config.clarityId) {
      window.clarity = window.clarity || function(){(window.clarity.q = window.clarity.q || []).push(arguments)};
      const clarityScript = document.createElement('script');
      clarityScript.async = true;
      clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(config.clarityId)}`;
      clarityScript.id = 'clarity-script';
      document.head.appendChild(clarityScript);
    }
  };

  const banner = document.querySelector('[data-cookie-banner]');
  const savedConsent = localStorage.getItem(consentKey);
  if (savedConsent === 'accepted') initAnalytics();
  if (!savedConsent && banner) banner.hidden = false;
  document.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
    localStorage.setItem(consentKey, 'accepted');
    if (banner) banner.hidden = true;
    initAnalytics();
  });
  document.querySelector('[data-cookie-reject]')?.addEventListener('click', () => {
    localStorage.setItem(consentKey, 'rejected');
    if (banner) banner.hidden = true;
  });

  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.addEventListener('click', () => {
      const area = link.dataset.area || 'geral';
      const situation = link.dataset.situation || 'não sei por onde começar';
      const position = link.dataset.position || 'unknown';
      link.href = `https://wa.me/${phone}?text=${encodeURIComponent(encodeMessage(area, situation))}`;
      track('whatsapp_click', { area, situation, position, page_location: window.location.href });
    });
  });

  const areaCopy = {
    geral: { title: 'Qual situação mais se parece com a sua?', summary: 'Você não precisa saber o nome jurídico do problema. Escolha uma frase abaixo ou uma área para começar.', footer: 'Todas as situações principais estão reunidas aqui.' },
    trabalhista: { title: 'Trabalhista: o que aconteceu no trabalho?', summary: 'Escolha a situação mais próxima. Eu organizo os documentos e explico o que pode ser discutido.', footer: 'Situações trabalhistas selecionadas para começar a conversa.' },
    familia: { title: 'Família: qual decisão você precisa tomar?', summary: 'Divórcio, pensão, guarda ou inventário: comece pela situação que mais se parece com a sua.', footer: 'Situações de família selecionadas para começar a conversa.' },
    criminal: { title: 'Criminal: você recebeu uma intimação?', summary: 'Antes de responder ou comparecer, eu leio o documento e explico o prazo e o que está em jogo.', footer: 'Situações criminais selecionadas para começar a conversa.' },
    servidores: { title: 'Servidor público: o que foi comunicado?', summary: 'Notificação, PAD ou punição: eu organizo o que está sendo apurado e o prazo para sua resposta.', footer: 'Situações de servidores selecionadas para começar a conversa.' },
    concursos: { title: 'Concurso público: onde surgiu o problema?', summary: 'Envie o edital e o resultado. Eu confiro a regra, a decisão e o prazo para avaliar o próximo passo.', footer: 'Situações de concursos selecionadas para começar a conversa.' },
    licitacoes: { title: 'Licitações: qual decisão afetou sua empresa?', summary: 'Edital, desclassificação ou sanção: eu organizo os documentos e o prazo para avaliar a medida cabível.', footer: 'Situações de licitações selecionadas para começar a conversa.' }
  };

  const situationTitle = document.querySelector('[data-situations-title]');
  const situationSummary = document.querySelector('[data-situations-summary]');
  const situationFooter = document.querySelector('[data-situations-footer]');
  const situationCards = [...document.querySelectorAll('[data-situation-card]')];
  const urgentCallout = document.querySelector('[data-urgent-callout]');
  const summaryCards = [...document.querySelectorAll('[data-summary-card]')];
  const areaControls = [...document.querySelectorAll('[data-area-target]')];

  const renderSituations = (area = 'geral', shouldScroll = false) => {
    const copy = areaCopy[area] || areaCopy.geral;
    if (situationTitle) situationTitle.textContent = copy.title;
    if (situationSummary) situationSummary.textContent = copy.summary;
    if (situationFooter) situationFooter.textContent = copy.footer;
    if (urgentCallout) urgentCallout.hidden = area !== 'criminal';
    situationCards.forEach((card) => {
      const visible = area === 'geral' ? false : card.dataset.area === area;
      card.hidden = !visible;
      card.setAttribute('aria-hidden', String(!visible));
      if (visible) card.classList.add('is-visible');
    });
    summaryCards.forEach((card) => {
      const visible = area === 'geral';
      card.hidden = !visible;
      card.setAttribute('aria-hidden', String(!visible));
      if (visible) card.classList.add('is-visible');
    });
    areaControls.forEach((control) => {
      const active = control.dataset.areaTarget === area;
      control.classList.toggle('is-active', active);
      if (control.matches('a,button,[role="button"]')) control.setAttribute('aria-current', active ? 'true' : 'false');
    });
    if (shouldScroll) document.querySelector('#situacoes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  areaControls.forEach((row) => row.addEventListener('click', (event) => {
    event.preventDefault();
    renderSituations(row.dataset.areaTarget, true);
    history.replaceState(null, '', '#situacoes');
  }));
  document.querySelector('[data-area-reset]')?.addEventListener('click', (event) => {
    event.preventDefault();
    renderSituations('geral', false);
    document.querySelector('#atuacao')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#atuacao');
  });
  renderSituations('geral');

  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('#site-nav');
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('menu-open', !open);
    document.body.classList.toggle('menu-open', !open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
  }));

  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 16);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries, obs) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  }), { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach((el) => observer ? observer.observe(el) : el.classList.add('is-visible'));

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
