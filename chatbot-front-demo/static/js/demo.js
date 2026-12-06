// Static capstone demo: all interactions stay in this browser.
(() => {
  const languages = [['pt-BR', 'Português', ''], ['en', 'English', 'en/'], ['es', 'Español', 'es/']];
  const page = location.pathname.split('/').at(-1) || 'index.html';
  const texts = {
  "pt-BR": [
    "Protótipo estático",
    "Demonstra o front-end de um trabalho de conclusão em grupo. Use dados fictícios.",
    "Ver código-fonte",
    "Voltar ao portfólio",
    "Idioma",
    "O protótipo inclui entrada, painel e avisos. Esta tela fica fora da demonstração.",
    "Ação simulada. Nenhum dado foi salvo."
  ],
  "en": [
    "Static prototype",
    "Front-end demo of a team capstone. Use fictional data.",
    "View source",
    "Back to the portfolio",
    "Language",
    "The prototype includes sign-in, dashboard, and announcements. This screen is outside the demo.",
    "Simulated action. No data was saved."
  ],
  "es": [
    "Prototipo estático",
    "Demo del front-end de un proyecto final en equipo. Usa datos ficticios.",
    "Ver código fuente",
    "Volver al portafolio",
    "Idioma",
    "El prototipo incluye inicio de sesión, panel y avisos. Esta pantalla queda fuera de la demo.",
    "Acción simulada. No se guardaron datos."
  ]
};
  const pageLanguage = document.documentElement.lang;
  const locale = pageLanguage.toLowerCase() === 'pt-br' ? 'pt-BR' : pageLanguage;
  const [title, description, source, portfolio, language, unavailable, simulated] = texts[locale] || texts['pt-BR'];
  const demoRoot = locale === 'pt-BR' ? '../' : '../../';

  function makeLink(label, href) {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = href;
    return link;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const banner = document.createElement('div');
    banner.className = 'demo-banner';
    const heading = document.createElement('strong');
    heading.textContent = title;
    const code = makeLink(source, 'https://github.com/leodah20/chatbot-front');
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', language);
    for (const [code, label, prefix] of languages) {
      const link = makeLink(label, demoRoot + prefix + 'chatbot-front-demo/' + page);
      link.lang = code;
      link.hreflang = code;
      if (code === locale) link.setAttribute('aria-current', 'page');
      if (nav.childNodes.length) nav.append(' · ');
      nav.append(link);
    }
    const back = makeLink(portfolio, '../');
    banner.append(heading, ' · ', description, ' ', code, ' · ', back, nav);
    document.body.prepend(banner);

    for (const element of document.querySelectorAll('[data-demo-stub]')) {
      element.addEventListener('click', event => {
        event.preventDefault();
        if (typeof showToast === 'function') showToast(unavailable, 'info');
        else alert(unavailable);
      });
    }
    for (const form of document.querySelectorAll('[data-demo-stub-submit]')) {
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (typeof showToast === 'function') showToast(simulated, 'success');
      });
    }
  });
})();
