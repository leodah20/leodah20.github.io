
import fs from 'node:fs';
import './build-chatbot-demo.mjs';
import { runInNewContext } from 'node:vm';

const rows = JSON.parse(fs.readFileSync(new URL('./translations.json', import.meta.url), 'utf8'));
const files = name => new URL('../' + name, import.meta.url);
const source = fs.readFileSync(files('index.html'), 'utf8');
const originalContent = runInNewContext(fs.readFileSync(files('js/content.js'), 'utf8') + '\nCONTENT');
const uiTranslations = JSON.parse(fs.readFileSync(new URL('./interface.json', import.meta.url), 'utf8'));
const menu = /<!-- languages:start -->[\s\S]*?<!-- languages:end -->/;
const languages = [['pt-BR', 'Português'], ['en', 'English'], ['es', 'Español']];
const targets = ['./', './en/', './es/'];
const canon = 'https://leodah20.github.io/';
const alternates = languages.map(([code], i) => `<link rel="alternate" hreflang="${code}" href="${canon + targets[i].slice(2)}">`).join('\n');
const langText = ['Idioma', 'Language', 'Idioma'];

for (const [index, [locale]] of languages.entries()) {
  const translate = value => rows.find(row => row[0] === value)?.[index] ?? value;
  const localize = data => {
    if (typeof data === 'string') {
      if (data.startsWith('blog/')) return data;
      return translate(data);
    }
    if (Array.isArray(data)) return data.map(localize);
    if (data && typeof data === 'object') {
      return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, localize(value)]));
    }
    return data;
  };
  const options = languages.map(([code, label], i) => {
    const href = index ? '../' + targets[i].slice(2) : targets[i];
    const current = index === i ? ' aria-current="page"' : '';
    return `<a lang="${code}" hreflang="${code}" href="${href}"${current}>${label}</a>`;
  }).join('');
  const selector = `<!-- languages:start --><nav class="portfolio-languages portfolio-languages--home" aria-label="${langText[index]}"><span class="portfolio-languages__label" aria-hidden="true">${langText[index]}</span>${options}</nav><!-- languages:end -->`;
  if (!source.match(menu)) throw new Error('Language navigation marker missing');
  if (!index) {
    fs.writeFileSync(files('index.html'), source.replace(menu, selector));
    continue;
  }
  let html = source.replace(menu, '<!-- PORTFOLIO_LANGUAGE_NAV -->').replace('lang="pt-BR"', `lang="${locale}"`)
    .replace(/(href|src)="((?!(?:[\w-]+:|#|\/))[^"]+)"/g, '$1="../$2"')
    .replace(`rel="canonical" href="${canon}"`, `rel="canonical" href="${canon}${locale}/"`);
  const phrases = rows.slice(0, rows.findIndex(([term]) => term === 'Analista de Redes Jr.')).sort((a, b) => b[0].length - a[0].length);
  const re = new RegExp(phrases.map(([value]) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  html = html.replace(re, translate);
  html = html.replace('<!-- PORTFOLIO_LANGUAGE_NAV -->', selector);
  html = html.replace(/href="\.\.\/blog\//g, 'href="blog/')
    .replace('../js/content.js', 'content.js')
    .replace('../whatsapp-report-assistant/assets/demo-grupo/pc-fila.png', 'runavolt-fila.png')
    .replaceAll('https://leodah20.github.io/runavolt-blog-publico/demonstracao/', `https://leodah20.github.io/runavolt-blog-publico/${locale}/demonstracao/`);
  fs.mkdirSync(files(locale), { recursive: true });
  fs.writeFileSync(files(`${locale}/index.html`), html);
  const labels = Object.fromEntries(uiTranslations.map(row => [row[0], row[index]]));
  fs.writeFileSync(files(`${locale}/content.js`), 'const CONTENT = ' + JSON.stringify(localize(originalContent), null, 2)
    + ';\nconst PORTFOLIO_UI = ' + JSON.stringify(labels, null, 2) + ';\n');
}
if (!source.includes('<link rel="alternate" hreflang="pt-BR"')) {
  const latest = fs.readFileSync(files('index.html'), 'utf8');
  fs.writeFileSync(files('index.html'), latest.replace('</head>', alternates + '\n</head>'));
}
