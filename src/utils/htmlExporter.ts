import { getLocalizedMarketLabel, THAI_MARKET_DATA, type MarketRow } from '../data/marketWeather';
import {
  CARTOON_IMAGE_PATH,
  NANO_BANANA_PROMPTS,
  SHARED_MEDIA_STORAGE_KEY,
  SHARED_VIDEO_STORAGE_KEY,
} from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type MediaSlotId, type NewspaperEdition } from '../data/types';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFlagEmojiLabel(code: LangCode): string {
  const map: Record<LangCode, string> = {
    de: '🇩🇪',
    th: '🇹🇭',
    en: '🇬🇧',
    ru: '🇷🇺',
    zh: '🇨🇳',
    fr: '🇫🇷',
    es: '🇪🇸',
  };
  return map[code];
}

/**
 * Generates a complete, self-contained, immediately renderable classical daily newspaper HTML document
 * for any of the 7 editions, complete with:
 * - Easy-to-edit `data-active-lang` flag highlight in the HTML source
 * - Linked filenames (`thailand-aktuell-de.html`, `thailand-aktuell-th.html`, ...)
 * - Shared media config (`shared-media.js` + localStorage) so inserting an image once in DE
 *   propagates across all 7 standalone HTML pages and automatically hides the Nano Banana 3 prompt
 * - Print-optimized CSS (`@media print`) for crisp PDF export
 */
export function buildStandaloneEditionHtml(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string
): string {
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang) || LANGUAGES[0];
  const { ui } = edition;

  const flagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === edition.lang;
    return `<a href="thailand-aktuell-${l.code}.html" data-lang="${l.code}" class="flag-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}>${getFlagEmojiLabel(l.code)} ${escapeHtml(l.nativeLabel)}</a>`;
  }).join('\n        ');

  const frontWeatherHtml = edition.frontWeatherCities
    .map(
      (c) => `
      <div class="weather-cell">
        <div class="weather-city">${escapeHtml(c.city)}</div>
        <div class="weather-temp">${c.highC}° / ${c.lowC}°C</div>
        <div class="weather-desc">${escapeHtml(c.conditionText)}</div>
      </div>`
    )
    .join('');

  const renderMarketRows = (rows: MarketRow[]) =>
    rows
      .map(
        (r) => `
        <div class="market-row">
          <div><span class="mono-sym">${escapeHtml(r.symbol)}</span> ${escapeHtml(getLocalizedMarketLabel(r, edition.lang))}</div>
          <div class="market-val"><strong>${escapeHtml(r.value)}</strong><br><span class="delta-${r.direction}">${escapeHtml(
          r.change
        )}</span></div>
        </div>`
      )
      .join('');

  const marketsHtml = `
    <aside class="markets-box">
      <h3>${escapeHtml(ui.marketsHeading)}</h3>
      <p class="meta-mono">${escapeHtml(ui.marketsSubheading)}</p>
      <h4>${escapeHtml(ui.stockSectionLabel)}</h4>
      ${renderMarketRows(THAI_MARKET_DATA.stocks)}
      <h4>${escapeHtml(ui.fxSectionLabel)}</h4>
      ${renderMarketRows(THAI_MARKET_DATA.fx)}
      <h4>${escapeHtml(ui.commoditiesSectionLabel)}</h4>
      ${renderMarketRows(THAI_MARKET_DATA.commodities)}
      <h4>${escapeHtml(ui.fuelSectionLabel)}</h4>
      ${renderMarketRows(THAI_MARKET_DATA.fuel)}
    </aside>`;

  const cartoonHtml = `
    <figure class="cartoon-box">
      <div class="box-kicker">${escapeHtml(ui.cartoonHeading)} · ${escapeHtml(ui.aiGeneratedCredit)}</div>
      <h3>${escapeHtml(ui.cartoonTitle)}</h3>
      <img src="${escapeHtml(CARTOON_IMAGE_PATH)}" alt="${escapeHtml(ui.cartoonTitle)}" />
      <figcaption><em>${escapeHtml(ui.cartoonCaption)}</em> (${escapeHtml(ui.aiGeneratedCredit)})</figcaption>
    </figure>`;

  const rubricsHtml = edition.rubrics
    .map((rubric, rIdx) => {
      const weatherDaysHtml = rubric.weather.days
        .map(
          (d) => `
          <div class="wday">
            <strong>${escapeHtml(d.dayLabel)}</strong>
            <div>${d.highC}° / ${d.lowC}°C</div>
            <div>${escapeHtml(d.conditionText)} (☂ ${d.rainPct}%)</div>
          </div>`
        )
        .join('');

      const articlesHtml = rubric.articles
        .map((art) => {
          const slotId = art.photoSlotId;
          const insertedUrl = slotId ? sharedImages[slotId] : undefined;
          const prompt = slotId ? NANO_BANANA_PROMPTS[slotId] : '';
          const photoHtml = slotId
            ? `
            <figure class="photo-slot" data-slot-id="${slotId}">
              <div class="photo-live"${insertedUrl ? '' : ' style="display:none"'}>
                <img src="${escapeHtml(insertedUrl || '')}" alt="${escapeHtml(art.photoCaption || art.headline)}" />
              </div>
              <div class="photo-placeholder"${insertedUrl ? ' style="display:none"' : ''}>
                <div class="ph-frame">
                  <strong>${escapeHtml(ui.photoPlaceholderBadge)}</strong>
                  <p>${escapeHtml(art.photoCaption || art.headline)}</p>
                </div>
                <div class="prompt-box">
                  <div class="prompt-label">${escapeHtml(ui.nanoBananaPromptLabel)}</div>
                  <code>${escapeHtml(prompt)}</code>
                </div>
              </div>
              <figcaption><em>${escapeHtml(art.photoCaption || art.headline)}</em> · <span class="ai-tag">${escapeHtml(
                ui.aiGeneratedCredit
              )}</span></figcaption>
            </figure>`
            : '';

          const parasHtml = art.paragraphs
            .map(
              (p, i) =>
                `<p>${i === 0 ? `<strong class="dateline">${escapeHtml(art.location)} —</strong> ` : ''}${escapeHtml(p)}</p>`
            )
            .join('\n');

          return `
            <article class="article${art.spanTwoColumns ? ' span-2' : ''}">
              <div class="article-meta"><span class="kicker">${escapeHtml(art.kicker)}</span> · ${escapeHtml(
            art.location
          )} · ${escapeHtml(art.byline)}</div>
              <h3>${escapeHtml(art.headline)}</h3>
              ${art.subheadline ? `<p class="subhead">${escapeHtml(art.subheadline)}</p>` : ''}
              ${photoHtml}
              ${art.pullQuote ? `<blockquote class="pullquote">${escapeHtml(art.pullQuote)}</blockquote>` : ''}
              <div class="article-body${art.spanTwoColumns ? ' two-col-text' : ''}">${parasHtml}</div>
            </article>`;
        })
        .join('\n');

      const videoHtml = rubric.includeVideoPlaceholder
        ? `
          <section class="video-slot" data-video-slot="true">
            <div class="box-kicker">${escapeHtml(ui.videoHeading)}</div>
            ${
              sharedVideoUrl
                ? `<p class="meta-mono">Video-URL: ${escapeHtml(sharedVideoUrl)}</p>`
                : `<div class="video-placeholder"><strong>${escapeHtml(ui.videoPlaceholderTitle)}</strong><p>${escapeHtml(
                    ui.videoPlaceholderDesc
                  )}</p></div>`
            }
          </section>`
        : '';

      return `
        <section id="${rubric.id}" class="rubric">
          <div class="rubric-head">
            <div>
              <h2>${escapeHtml(rubric.title)}</h2>
              <p class="rubric-sub">${escapeHtml(rubric.subtitle)}</p>
            </div>
            <span class="meta-mono">${escapeHtml(rubric.editionPage)}</span>
          </div>
          <div class="rubric-weather">
            <div><strong>${escapeHtml(ui.forecastLabel)} · ${escapeHtml(rubric.weather.regionName)}</strong><p>${escapeHtml(
        rubric.weather.summary
      )}</p></div>
            <div class="wday-grid">${weatherDaysHtml}</div>
          </div>
          <div class="broadsheet-grid">
            ${articlesHtml}
            ${rIdx === 0 ? `<div class="sidebar-col">${marketsHtml}${cartoonHtml}</div>` : ''}
          </div>
          ${videoHtml}
        </section>`;
    })
    .join('\n');

  const serializedImages = JSON.stringify(sharedImages).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${langMeta.htmlLang}" data-edition-lang="${edition.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(edition.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(edition.metaDescription)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Playfair+Display:ital,wght@0,700;0,900;1,600&family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
  <style>
    :root { --paper:#F8F5EE; --tint:#EFECE3; --ink:#161412; --muted:#524B42; --rule:#CBC4B6; --accent:#8B1E24; }
    * { box-sizing:border-box; }
    body { margin:0; background:var(--paper); color:var(--ink); font-family:'Source Serif 4',Georgia,serif; line-height:1.65; }
    .page { max-width:1360px; margin:0 auto; padding:16px 24px 48px; }
    .flag-bar { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; padding:8px 0; border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:12px; }
    .flag-link { text-decoration:none; color:var(--muted); padding:4px 8px; border:1px solid transparent; }
    .flag-link.is-active { border-color:var(--accent); background:var(--tint); color:var(--ink); font-weight:700; box-shadow:inset 0 -2px 0 var(--accent); }
    .masthead { text-align:center; padding:20px 0 14px; border-bottom:3px solid var(--ink); }
    .masthead-meta { display:flex; justify-content:space-between; font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); text-transform:uppercase; }
    .masthead h1 { font-family:'Playfair Display',Georgia,serif; font-size:clamp(2.4rem,5vw,4.3rem); margin:8px 0 4px; letter-spacing:.04em; line-height:1; }
    .masthead-sub { font-family:system-ui,sans-serif; font-size:11px; letter-spacing:.2em; color:var(--accent); font-weight:700; }
    .front-weather { display:grid; grid-template-columns:repeat(auto-fit,minmax(145px,1fr)); gap:10px; padding:12px; margin:16px 0 24px; background:var(--tint); border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); }
    .weather-city { font-weight:700; font-size:13px; }
    .weather-temp { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:600; }
    .weather-desc { font-size:11px; color:var(--muted); }
    .rubric { border-top:3px solid var(--ink); padding-top:24px; margin-top:32px; }
    .rubric-head { display:flex; justify-content:space-between; align-items:baseline; border-bottom:1px solid var(--ink); padding-bottom:8px; margin-bottom:14px; }
    .rubric-head h2 { font-family:'Playfair Display',serif; font-size:28px; margin:0; }
    .rubric-sub { font-style:italic; font-size:13px; color:var(--muted); margin:2px 0 0; }
    .rubric-weather { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; padding:12px; background:var(--tint); border:1px solid var(--rule); margin-bottom:18px; font-size:12px; }
    .wday-grid { display:grid; grid-template-columns:repeat(3,minmax(110px,1fr)); gap:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .broadsheet-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
    .article { border-bottom:1px solid var(--rule); padding-bottom:18px; }
    .article.span-2 { grid-column:span 2; }
    .article-meta { font-family:system-ui,sans-serif; font-size:11px; color:var(--muted); margin-bottom:6px; }
    .kicker { color:var(--accent); font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .article h3 { font-family:'Playfair Display',serif; font-size:22px; line-height:1.18; margin:0 0 8px; }
    .article.span-2 h3 { font-size:30px; }
    .subhead { font-style:italic; color:var(--muted); margin:0 0 10px; }
    .article-body { font-size:15px; text-align:justify; }
    .article-body.two-col-text { columns:2; column-gap:26px; column-rule:1px solid var(--rule); }
    .dateline { font-family:system-ui,sans-serif; font-size:11px; text-transform:uppercase; }
    .pullquote { border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); padding:10px 14px; margin:14px 0; font-family:'Playfair Display',serif; font-style:italic; font-size:18px; text-align:center; }
    .photo-slot { margin:12px 0; }
    .photo-slot img { width:100%; display:block; border:1px solid var(--ink); }
    .ph-frame { border:1px dashed #8A8275; background:#F4F1E9; padding:24px; text-align:center; }
    .prompt-box { background:#E9E4D8; border:1px solid var(--rule); border-top:0; padding:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .prompt-label { font-family:system-ui,sans-serif; font-weight:700; font-size:10px; text-transform:uppercase; margin-bottom:4px; color:var(--muted); }
    figcaption { font-size:12px; color:var(--muted); margin-top:6px; }
    .ai-tag { font-family:system-ui,sans-serif; font-size:10px; }
    .markets-box, .cartoon-box { background:var(--tint); border:1px solid var(--rule); padding:14px; margin-bottom:18px; }
    .markets-box h3, .cartoon-box h3 { font-family:'Playfair Display',serif; margin:0 0 6px; }
    .markets-box h4 { font-family:system-ui,sans-serif; font-size:10px; text-transform:uppercase; letter-spacing:.12em; color:var(--muted); border-bottom:1px solid var(--rule); padding-bottom:4px; margin:12px 0 6px; }
    .market-row { display:flex; justify-content:space-between; gap:8px; padding:4px 0; border-bottom:1px solid #DDD7C9; font-size:12px; }
    .market-val { text-align:right; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .mono-sym, .meta-mono { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); }
    .delta-up { color:#185A37; } .delta-down { color:#8B1E24; }
    .cartoon-box img { width:100%; border:1px solid var(--ink); display:block; }
    .video-slot { margin:20px 0; padding:16px; border:1px solid var(--ink); background:var(--tint); }
    .video-placeholder { border:1px dashed #8A8275; background:var(--paper); padding:28px; text-align:center; margin-top:8px; }
    .box-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); margin-bottom:6px; }
    footer { margin-top:36px; padding:24px; border-top:3px solid var(--ink); background:var(--tint); font-size:13px; }
    .ai-notice { padding:12px; background:var(--paper); border:1px solid var(--ink); font-weight:600; margin-bottom:14px; }
    @media (max-width: 960px) { .broadsheet-grid { grid-template-columns:1fr; } .article.span-2 { grid-column:span 1; } .article-body.two-col-text { columns:1; } }
    @media print {
      body { background:#fff; }
      .page { max-width:none; padding:0; }
      .flag-bar { display:none !important; }
      .rubric { page-break-before:auto; }
      article, figure, aside { break-inside:avoid; }
    }
  </style>
</head>
<body data-active-lang="${edition.lang}">
  <div class="page">
    <!-- FLAGGENAUSWAHL: Zum manuellen Anpassen der aktiven Sprache einfach class="is-active" und data-active-lang verschieben -->
    <nav class="flag-bar" aria-label="${escapeHtml(ui.languageBarLabel)}">
      <div>${flagLinksHtml}</div>
      <div>${escapeHtml(ui.dateLine)}</div>
    </nav>

    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(ui.issueLine)}</span>
        <span>${escapeHtml(ui.dateLine)}</span>
      </div>
      <h1>${escapeHtml(ui.mastheadTitle)}</h1>
      <div class="masthead-sub">${escapeHtml(ui.mastheadSubtitle)}</div>
    </header>

    <section class="front-weather">${frontWeatherHtml}</section>

    <main>${rubricsHtml}</main>

    <footer id="impressum">
      <h2>${escapeHtml(ui.impressumHeading)}</h2>
      <div class="ai-notice">${escapeHtml(ui.impressumAiNotice)}</div>
      <p>${escapeHtml(ui.impressumLegalIntro)}<br>
      <strong>Stephan Schmidt, Liebigstraße 29, 30163 Hannover, stephan@trindo.de</strong></p>
      <p>${escapeHtml(ui.impressumDisclaimerText)}</p>
      <p>${escapeHtml(ui.impressumCopyrightText)}</p>
    </footer>
  </div>

  <!-- GEMEINSAME BILD-SYNCHRONISATION FÜR ALLE 7 HTML-AUSGABEN -->
  <script>
    (function () {
      var EMBEDDED_MEDIA = ${serializedImages};
      var STORAGE_KEY = '${SHARED_MEDIA_STORAGE_KEY}';
      var VIDEO_KEY = '${SHARED_VIDEO_STORAGE_KEY}';
      var merged = Object.assign({}, EMBEDDED_MEDIA);
      try {
        var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        Object.assign(merged, saved);
      } catch (e) {}
      document.querySelectorAll('[data-slot-id]').forEach(function (fig) {
        var id = fig.getAttribute('data-slot-id');
        var url = merged[id];
        if (url) {
          var live = fig.querySelector('.photo-live');
          var ph = fig.querySelector('.photo-placeholder');
          var img = live && live.querySelector('img');
          if (img) img.src = url;
          if (live) live.style.display = 'block';
          if (ph) ph.style.display = 'none';
        }
      });
      void VIDEO_KEY;
    })();
  </script>
</body>
</html>`;
}

export function triggerHtmlDownload(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
