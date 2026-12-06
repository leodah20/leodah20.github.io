#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Static blog builder. Run with: node blog/build.mjs
//
// Reads blog/data/<slug>.json (one per project series) + the chapter Markdown
// files it points to, and emits static HTML pages under blog/<slug>/... —
// no server, no framework, matches the rest of the site (GitHub Pages just
// serves whatever this writes). Re-run after editing/adding any chapter.
// ---------------------------------------------------------------------------

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderMarkdown, escapeHtml } from "./_lib/markdown.mjs";

const BLOG_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(BLOG_DIR, "..");
const DATA_DIR = path.join(BLOG_DIR, "data");
const LOCALES_DIR = path.join(BLOG_DIR, "locales");
const canonicalHost = "https://leodah20.github.io/";
const languages = [["pt-BR", "", "Português"], ["en", "en/", "English"], ["es", "es/", "Español"]];
const blogLabels = {
  "pt-BR": ["Idioma", "Blog de estudos", "Séries curtas sobre decisões que tomei nos meus projetos, do código à infraestrutura.", "Série concluída", "capítulo", "capítulos", "Ler série", "Ver código", "Voltar à série", "Capítulos da série", "min de leitura", "Parte", "de", "Blog — Leonardo Cordeiro", "Bastidores reais dos meus projetos: decisões, arquitetura, código e o que deu certo (ou não)."],
  en: ["Language", "Study blog", "Short series about decisions I made in my projects, from code to infrastructure.", "Completed series", "chapter", "chapters", "Read series", "View source", "Back to series", "Chapters in this series", "min read", "Part", "of", "Blog — Leonardo Cordeiro", "The engineering decisions, architecture and code behind my projects."],
  es: ["Idioma", "Blog de estudios", "Series breves sobre decisiones de mis proyectos, desde el código hasta la infraestructura.", "Serie finalizada", "capítulo", "capítulos", "Leer serie", "Ver código", "Volver a la serie", "Capítulos de la serie", "min de lectura", "Parte", "de", "Blog — Leonardo Cordeiro", "Decisiones de ingeniería, arquitectura y código de mis proyectos."]
};
const sidebarLabels = {
  "pt-BR": ["Navegação principal", "Projetos", "Currículo", "Tecnologias", "Certificações", "Contato", "Alterar tema", "Pausar movimento", "Pular para o conteúdo"],
  en: ["Main navigation", "Projects", "Résumé", "Technologies", "Certifications", "Contact", "Change theme", "Pause motion", "Skip to content"],
  es: ["Navegación principal", "Proyectos", "Currículo", "Tecnologías", "Certificaciones", "Contacto", "Cambiar tema", "Pausar movimiento", "Saltar al contenido"]
};
const catalogue = readJson(path.join(LOCALES_DIR, "catalogue.json"));

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function sidebarNav(prefix, locale, folder) {
  const home = `${prefix}${folder}`;
  const [nav, projects, resume, skills, certificates, contact, theme, motion] = sidebarLabels[locale];
  return `<nav class="sidebar" id="sidebar" aria-label="${nav}">
  <a class="sidebar__brand" href="${home}"><span aria-hidden="true">$_</span> Leonardo</a>
  <ul class="sidebar__nav">
    <li><a href="${home}#projects"><span class="sidebar__label">${projects}</span></a></li>
    <li><a href="${home}#experience"><span class="sidebar__label">${resume}</span></a></li>
    <li><a href="${home}#skills"><span class="sidebar__label">${skills}</span></a></li>
    <li><a href="${home}#certifications" class="nav-detail"><span class="sidebar__label">${certificates}</span></a></li>
    <li><a href="${home}#github-status" class="nav-detail"><span class="sidebar__label">GitHub</span></a></li>
    <li><a href="${home}#contact"><span class="sidebar__label">${contact}</span></a></li>
    <li><a href="${prefix}${folder}blog/" aria-current="true"><span class="sidebar__label">Blog</span></a></li>
  </ul>
  <div class="sidebar__tools"><button class="theme-toggle" id="themeToggle" type="button" hidden>${theme}</button>
  <button class="motion-toggle" id="motionToggle" type="button" aria-pressed="false" hidden>${motion}</button></div>
</nav>`;
}

function pageShell({ title, description, bodyHtml, route, locale, folder }) {
  const depth = (folder + route).split("/").filter(Boolean).length;
  const prefix = "../".repeat(depth);
  const alternates = languages.map(([code, target, label]) => ({
    code, label, canonical: canonicalHost + target + route, relative: prefix + target + route
  }));
  const menu = alternates.map(({ code, label, relative }) => {
    const current = code === locale ? ' aria-current="page"' : "";
    return `<a href="${relative}" hreflang="${code}" lang="${code}"${current}>${label}</a>`;
  }).join(" · ");
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonicalHost + folder + route}">
${alternates.map(({ code, canonical }) => `<link rel="alternate" hreflang="${code}" href="${canonical}">`).join("\n")}
<link rel="icon" type="image/svg+xml" href="${prefix}favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${prefix}css/style.css">
<link rel="stylesheet" href="${prefix}css/orbital.css?v=1">
<link rel="stylesheet" href="${prefix}css/blog.css">
</head>
<body class="blog-body">
<a href="#main" class="skip-link">${sidebarLabels[locale][8]}</a>
<div class="crt-overlay" aria-hidden="true"></div>
<div class="bg-aurora" aria-hidden="true"></div>
<div class="bg-stars bg-stars--large" id="bgStarsLarge" aria-hidden="true"></div>
<div class="bg-stars bg-stars--medium" id="bgStarsMedium" aria-hidden="true"></div>
<div class="bg-stars bg-stars--small" id="bgStarsSmall" aria-hidden="true"></div>
<div class="bg-grid" aria-hidden="true"></div>
${sidebarNav(prefix, locale, folder)}
<main class="blog-main" id="main" tabindex="-1">
<nav class="portfolio-languages" aria-label="${blogLabels[locale][0]}">${menu}</nav>
${bodyHtml}
</main>
${folder ? `<script src="${prefix}${folder}content.js"></script>` : ""}
<script src="${prefix}js/shell.js"></script>
</body>
</html>
`;
}

function chapterNav(series, chapterIndex, labels) {
  const prev = series.chapters[chapterIndex - 1];
  const next = series.chapters[chapterIndex + 1];
  const links = [];
  if (prev && prev.status === "published") {
    links.push(`<a class="article-nav__link article-nav__link--prev" href="../${prev.slug}/">&larr; ${escapeHtml(prev.title)}</a>`);
  }
  links.push(`<a class="article-nav__link" href="../">${labels[8]}</a>`);
  if (next && next.status === "published") {
    links.push(`<a class="article-nav__link article-nav__link--next" href="../${next.slug}/">${escapeHtml(next.title)} &rarr;</a>`);
  }
  return `<nav class="article-nav" aria-label="${labels[9]}">${links.join("")}</nav>`;
}

function buildChapterPage(series, chapter, chapterIndex, locale, folder) {
  const labels = blogLabels[locale];
  const directory = folder ? path.join(LOCALES_DIR, locale) : DATA_DIR;
  const mdPath = path.join(directory, series.slug, chapter.file);
  const markdown = fs.readFileSync(mdPath, "utf8");
  const { html } = renderMarkdown(markdown);

  const body = `
  <article class="article">
    <p class="article__breadcrumb">
      <a href="../../">#blog</a> / <a href="../">${escapeHtml(series.projectTitle)}</a> / ${labels[4]} ${chapter.number}
    </p>
    <h1 class="article__title">${escapeHtml(chapter.articleTitle || chapter.title)}</h1>
    <p class="article__subtitle">${escapeHtml(chapter.subtitle)}</p>
    <p class="article__meta">${chapter.readingMinutes} ${labels[10]} · ${labels[11]} ${chapter.number} ${labels[12]} ${series.chapters.length}</p>
    <div class="article__body">
${html}
    </div>
    ${chapterNav(series, chapterIndex, labels)}
  </article>`;

  return pageShell({
    title: `${chapter.articleTitle || chapter.title} — ${series.projectTitle}`,
    description: chapter.subtitle,
    bodyHtml: body,
    route: `blog/${series.slug}/${chapter.slug}/`, locale, folder,
  });
}

function buildSeriesPage(series, locale, folder) {
  const labels = blogLabels[locale];
  const items = series.chapters
    .map((c) => {
        return `<li class="series-toc__item series-toc__item--published">
          <a href="${c.slug}/">
            <span class="series-toc__number">${String(c.number).padStart(2, "0")}</span>
            <span class="series-toc__title">${escapeHtml(c.title)}</span>
          </a>
          <p class="series-toc__oneline">${escapeHtml(c.oneLine)}</p>
        </li>`;
    })
    .join("\n");

  const body = `
  <section class="series">
    <p class="article__breadcrumb"><a href="../">#blog</a> / ${escapeHtml(series.projectTitle)}</p>
    <h1 class="series__title">${escapeHtml(series.projectTitle)}</h1>
    <p class="series__summary">${escapeHtml(series.seriesSummary)}</p>
    <p class="article__meta">${labels[3]} · ${series.chapters.length} ${labels[series.chapters.length === 1 ? 4 : 5]}</p>
    <p class="series__repo-link"><a href="${escapeHtml(series.repoUrl)}">${escapeHtml(series.repoLabel || labels[7])}</a></p>
    <ol class="series-toc">
${items}
    </ol>
  </section>`;

  return pageShell({
    title: series.projectTitle,
    description: series.seriesSummary,
    bodyHtml: body,
    route: `blog/${series.slug}/`, locale, folder,
  });
}

function buildBlogIndex(allSeries, locale, folder) {
  const labels = blogLabels[locale];
  const cards = allSeries
    .map((series) => {
      const published = series.chapters.filter((c) => c.status === "published").length;
      return `<article class="host-card series-card${series.featured ? " host-card--featured" : ""}">
        <div class="host-card__head">
          <h2 class="host-card__name">${escapeHtml(series.projectTitle)}</h2>
          <span class="host-card__status">${labels[3]} · ${published} ${labels[published === 1 ? 4 : 5]}</span>
        </div>
        <p class="host-card__desc">${escapeHtml(series.seriesSummary)}</p>
        <div class="host-card__links">
          <a class="host-card__link" href="${series.slug}/">${labels[6]}</a>
        </div>
      </article>`;
    })
    .join("\n");

  const body = `
  <section class="window is-revealed" id="blog-index">
    <div class="window__chrome">
      <span class="dot dot--red"></span><span class="dot dot--yellow"></span><span class="dot dot--green"></span>
      <span class="window__title">blog/ — series</span>
    </div>
    <div class="window__body">
      <h1 class="series__title">${labels[1]}</h1>
      <p class="series__summary blog-index__intro">${labels[2]}</p>
      <div class="hosts-grid" id="blogSeriesGrid">
${cards}
      </div>
    </div>
  </section>`;

  return pageShell({
    title: labels[13],
    description: labels[14],
    bodyHtml: body,
    route: "blog/", locale, folder,
  });
}

function localizeSeries(series, locale) {
  const [titles, summaries, chapters] = catalogue[series.slug];
  if (chapters.length !== series.chapters.length) throw new Error(`Missing translated chapters for ${series.slug}`);
  const offset = locale === "es" ? 1 : 0;
  const projectTitle = titles[offset];
  const seriesSummary = summaries[offset];
  const repoLabel = series.repoLabel ? (offset ? "Ver documentación del proyecto" : "View project documentation") : undefined;
  return {
    ...series, projectTitle, seriesSummary, repoLabel,
    chapters: series.chapters.map((chapter, index) => {
      const data = chapters[index];
      const title = data[offset];
      return { ...chapter, title, articleTitle: title, subtitle: data[2 + offset], oneLine: data[4 + offset] };
    })
  };
}

function main() {
  const manifestFiles = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();

  const allSeries = manifestFiles.map((f) => {
    const series = readJson(path.join(DATA_DIR, f));
    if (series.slug !== f.slice(0, -5) || !/^[a-z0-9-]+$/.test(series.slug)
        || !Array.isArray(series.chapters) || series.chapters.length < 1 || series.chapters.length > 3) {
      throw new Error(`Série inválida: ${f}`);
    }
    const seen = new Set();
    for (const [idx, chapter] of series.chapters.entries()) {
      if (chapter.status !== "published" || chapter.number !== idx + 1 || !/^[a-z0-9-]+$/.test(chapter.slug)
          || chapter.file !== chapter.slug + ".md" || seen.has(chapter.slug)
          || !Number.isSafeInteger(chapter.readingMinutes) || chapter.readingMinutes < 1
          || !fs.existsSync(path.join(DATA_DIR, series.slug, chapter.file))) {
        throw new Error(`Capítulo inválido ou sem texto em ${f}: ${idx + 1}`);
      }
      seen.add(chapter.slug);
    }
    return series;
  }).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  for (const [locale, folder] of languages) {
    const localized = folder ? allSeries.map(series => localizeSeries(series, locale)) : allSeries;
    const output = path.join(ROOT_DIR, folder, "blog");
    for (const series of localized) {
      const seriesDir = path.join(output, series.slug);
      fs.mkdirSync(seriesDir, { recursive: true });
      fs.writeFileSync(path.join(seriesDir, "index.html"), buildSeriesPage(series, locale, folder));
      series.chapters.forEach((chapter, index) => {
        if (chapter.status !== "published") return;
        const chapterDir = path.join(seriesDir, chapter.slug);
        fs.mkdirSync(chapterDir, { recursive: true });
        fs.writeFileSync(path.join(chapterDir, "index.html"), buildChapterPage(series, chapter, index, locale, folder));
      });
    }
    fs.writeFileSync(path.join(output, "index.html"), buildBlogIndex(localized, locale, folder));
  }

  // Índice de metadados para consumidores que não precisam do HTML.
  fs.writeFileSync(
    path.join(BLOG_DIR, "data", "index.json"),
    JSON.stringify(
      allSeries.map((s) => ({
        slug: s.slug,
        projectTitle: s.projectTitle,
        seriesSummary: s.seriesSummary,
        repoUrl: s.repoUrl,
        ...(s.repoLabel ? { repoLabel: s.repoLabel } : {}),
        publishedChapters: s.chapters.filter((c) => c.status === "published").length,
        latestChapter: [...s.chapters].reverse().find((c) => c.status === "published") || null,
      })),
      null,
      2
    )
  );

  console.log(`\nblog/ built: ${allSeries.length} series, wrote blog/data/index.json`);
}

main();
