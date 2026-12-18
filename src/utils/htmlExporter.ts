import {
  ARCHIVE_LABELS,
  PUBLISHED_ISSUES_FALLBACK,
  getLocalizedIssueSummary,
  isCurrentPublishedIssue,
  resolveArchiveOverviewHref,
  resolveIssueHref,
  type ArchiveLinkContext,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { getLocalizedMarketLabel, THAI_MARKET_DATA, type MarketRow } from '../data/marketWeather';
import {
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  NANO_BANANA_PROMPTS,
  SHARED_MEDIA_STORAGE_KEY,
  SHARED_VIDEO_STORAGE_KEY,
  STATIC_CARTOON_IMAGE_PATH,
  normalizeEmbedVideoUrl,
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

export function getFlagImagePath(code: LangCode): string {
  return `img/flag-${code}.svg`;
}

/**
 * Generates the central `shared-media.js` registry referenced by all 7 static HTML files.
 * Entering a photo path once (e.g. 'img/photo_nat_cremation.jpg') automatically renders
 * that photo in all 7 language editions and hides the Nano Banana 3 prompt.
 */
export function buildSharedMediaScript(
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  sharedVideoUrl = ''
): string {
  const allSlotIds = Object.keys(NANO_BANANA_PROMPTS) as MediaSlotId[];
  const imageEntries = allSlotIds
    .map((slotId) => {
      const value = sharedImages[slotId] ?? '';
      return `    ${slotId}: ${JSON.stringify(value)}, // z. B. "img/${slotId}.jpg"`;
    })
    .join('\n');

  return `/**
 * Zentrale Medien-Konfiguration für alle 7 statischen HTML-Ausgaben von THAILAND AKTUELL.
 *
 * EINMALIG EINTRAGEN — ÜBERALL ANZEIGEN:
 * 1. Speichern Sie Ihre Nano-Banana-3-Bilder im Ordner /img/ (z. B. img/photo_nat_cremation.jpg).
 * 2. Tragen Sie hier den relativen Dateipfad einmalig ein.
 * 3. Sobald ein Bildpfad gesetzt ist, verschwindet der Bild-Prompt automatisch und das Foto
 *    erscheint gleichzeitig in allen 7 Sprachausgaben (DE, TH, EN, RU, ZH, FR, ES).
 */
window.THAILAND_AKTUELL_MEDIA = {
  images: {
${imageEntries}
  },
  // Video-Link für die Rubrik THAILAND ÜBERREGIONAL (YouTube, Vimeo oder MP4-Datei)
  videoUrl: ${JSON.stringify(sharedVideoUrl)},
};
`;
}

/**
 * Generates a complete, self-contained, immediately renderable classical daily newspaper HTML document
 * for any of the 7 editions, complete with:
 * - Linked SVG flags in `/img/flag-<lang>.svg` and easy-to-edit `data-active-lang` highlight in source
 * - Linked filenames (`thailand-aktuell-de.html`, `thailand-aktuell-th.html`, ...)
 * - Cartoon linked from `img/cartoon.jpg`
 * - Shared media config (`shared-media.js` + localStorage) so inserting an image once in DE
 *   propagates across all 7 standalone HTML pages and automatically hides the Nano Banana 3 prompt
 * - Print-optimized CSS (`@media print`) for crisp PDF export
 */
export interface StandaloneHtmlOptions {
  archivedIssues?: PublishedIssueEntry[];
  linkContext?: ArchiveLinkContext;
  currentIssueSlug?: string;
  currentIssueNumber?: number;
  /**
   * When true (default for live static pages), omits any unfilled photo/video placeholders
   * and all Nano Banana 3 prompts from the exported HTML.
   * Inserted photo/video slots ALWAYS omit their placeholders and prompts regardless of this flag.
   */
  stripUnfilledPlaceholders?: boolean;
}

export function buildStandaloneEditionHtml(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>>,
  sharedVideoUrl: string,
  options: StandaloneHtmlOptions = {}
): string {
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang) || LANGUAGES[0];
  const { ui } = edition;
  const archiveLabels = ARCHIVE_LABELS[edition.lang];
  const archiveLinkContext: ArchiveLinkContext = options.linkContext ?? 'root-static';
  const currentIssueSlug = options.currentIssueSlug ?? CURRENT_ISSUE_SLUG;
  const currentIssueNumber = options.currentIssueNumber ?? CURRENT_ISSUE_NUMBER;
  const stripUnfilledPlaceholders = options.stripUnfilledPlaceholders ?? true;
  const archivedIssues =
    options.archivedIssues && options.archivedIssues.length > 0
      ? options.archivedIssues
      : PUBLISHED_ISSUES_FALLBACK;
  const normalizedVideo = sharedVideoUrl ? normalizeEmbedVideoUrl(sharedVideoUrl) : null;
  let hasDraftPhotoPlaceholder = false;
  let hasDraftVideoPlaceholder = false;

  const flagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === edition.lang;
    return `<a href="thailand-aktuell-${l.code}.html" data-lang="${l.code}" hreflang="${l.htmlLang}" class="flag-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}><img src="${getFlagImagePath(l.code)}" alt="" class="flag-img" width="18" height="12" /><span>${escapeHtml(
      l.nativeLabel
    )}</span></a>`;
  }).join('\n        ');

  const footerFlagLinksHtml = LANGUAGES.map((l) => {
    const active = l.code === edition.lang;
    return `<a href="thailand-aktuell-${l.code}.html" class="footer-lang-link${
      active ? ' is-active' : ''
    }"${active ? ' aria-current="page"' : ''}><img src="${getFlagImagePath(l.code)}" alt="" class="footer-flag-img" width="14" height="10" /><span>${l.code.toUpperCase()}</span></a>`;
  }).join('\n          ');

  const rubricNavHtml = edition.rubrics
    .map(
      (r, idx) =>
        `${idx > 0 ? '<span class="nav-sep" aria-hidden="true">·</span>' : ''}<a href="#${r.id}">${escapeHtml(
          r.title
        )}</a>`
    )
    .join('');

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
    <aside class="markets-banner" aria-label="${escapeHtml(ui.marketsHeading)}">
      <div class="markets-head">
        <h3>${escapeHtml(ui.marketsHeading)}</h3>
        <p class="meta-mono">${escapeHtml(ui.marketsSubheading)}</p>
      </div>
      <div class="markets-cols">
        <div class="markets-col">
          <h4>${escapeHtml(ui.stockSectionLabel)}</h4>
          ${renderMarketRows(THAI_MARKET_DATA.stocks)}
          <h4 class="markets-sub-h4">${escapeHtml(ui.commoditiesSectionLabel)}</h4>
          ${renderMarketRows(THAI_MARKET_DATA.commodities)}
        </div>
        <div class="markets-col">
          <h4>${escapeHtml(ui.fxSectionLabel)}</h4>
          ${renderMarketRows(THAI_MARKET_DATA.fx)}
        </div>
        <div class="markets-col markets-col-fuel">
          <div>
            <h4>${escapeHtml(ui.fuelSectionLabel)}</h4>
            ${renderMarketRows(THAI_MARKET_DATA.fuel)}
          </div>
          <p class="markets-note">${escapeHtml(ui.marketsSubheading)}</p>
        </div>
      </div>
    </aside>`;

  const cartoonHtml = `
    <figure class="cartoon-box">
      <div class="cartoon-head">
        <span class="box-kicker">${escapeHtml(ui.cartoonHeading)}</span>
        <span class="meta-mono">${escapeHtml(ui.aiGeneratedCredit)}</span>
      </div>
      <h3>${escapeHtml(ui.cartoonTitle)}</h3>
      <div class="cartoon-frame">
        <img src="${STATIC_CARTOON_IMAGE_PATH}" alt="${escapeHtml(ui.cartoonTitle)}" />
      </div>
      <figcaption><em>${escapeHtml(ui.cartoonCaption)}</em> <span class="ai-tag">(${escapeHtml(ui.aiGeneratedCredit)})</span></figcaption>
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

      const renderArticleHtml = (art: NewspaperEdition['rubrics'][number]['articles'][number]) => {
        const slotId = art.photoSlotId;
        const insertedUrl = slotId ? sharedImages[slotId]?.trim() : undefined;
        const prompt = slotId ? NANO_BANANA_PROMPTS[slotId] : '';

        let photoHtml = '';
        if (slotId && insertedUrl) {
          photoHtml = `
            <figure class="photo-slot" data-slot-id="${slotId}">
              <div class="photo-live">
                <img src="${escapeHtml(insertedUrl)}" alt="${escapeHtml(art.photoCaption || art.headline)}" />
              </div>
              <figcaption><em>${escapeHtml(art.photoCaption || art.headline)}</em> · <span class="ai-tag">${escapeHtml(
            ui.aiGeneratedCredit
          )}</span></figcaption>
            </figure>`;
        } else if (slotId && !stripUnfilledPlaceholders) {
          hasDraftPhotoPlaceholder = true;
          photoHtml = `
            <figure class="photo-slot" data-slot-id="${slotId}">
              <div class="photo-live" style="display:none">
                <img src="" alt="${escapeHtml(art.photoCaption || art.headline)}" />
              </div>
              <div class="photo-placeholder">
                <div class="ph-frame">
                  <strong>${escapeHtml(ui.photoPlaceholderBadge)}</strong>
                  <p>${escapeHtml(art.photoCaption || art.headline)}</p>
                  <p class="ph-path">Zieldatei: <code>img/${slotId}.jpg</code></p>
                </div>
                <div class="prompt-box">
                  <div class="prompt-label">${escapeHtml(ui.nanoBananaPromptLabel)}</div>
                  <code>${escapeHtml(prompt)}</code>
                </div>
              </div>
              <figcaption><em>${escapeHtml(art.photoCaption || art.headline)}</em> · <span class="ai-tag">${escapeHtml(
            ui.aiGeneratedCredit
          )}</span></figcaption>
            </figure>`;
        }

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
      };

      const topArticlesHtml = rubric.articles.slice(0, 2).map(renderArticleHtml).join('\n');
      const bottomArticlesHtml = rubric.articles.slice(2).map(renderArticleHtml).join('\n');

      let videoHtml = '';
      if (rubric.includeVideoPlaceholder && normalizedVideo) {
        const mediaEmbedHtml =
          normalizedVideo.kind === 'video'
            ? `<video src="${escapeHtml(normalizedVideo.src)}" controls></video>`
            : `<iframe src="${escapeHtml(normalizedVideo.src)}" title="${escapeHtml(
                ui.videoHeading
              )}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;

        videoHtml = `
          <section class="video-slot" data-video-slot="true">
            <div class="video-head">
              <div class="box-kicker">${escapeHtml(ui.videoHeading)}</div>
            </div>
            <div class="video-live">${mediaEmbedHtml}</div>
            <div class="video-meta">
              <p>${escapeHtml(ui.videoCaption)}</p>
            </div>
          </section>`;
      } else if (rubric.includeVideoPlaceholder && !stripUnfilledPlaceholders) {
        hasDraftVideoPlaceholder = true;
        videoHtml = `
          <section class="video-slot" data-video-slot="true">
            <div class="video-head">
              <div class="box-kicker">${escapeHtml(ui.videoHeading)}</div>
            </div>
            <div class="video-live" style="display:none"></div>
            <div class="video-placeholder">
              <strong>${escapeHtml(ui.videoPlaceholderTitle)}</strong>
              <p>${escapeHtml(ui.videoPlaceholderDesc)}</p>
            </div>
            <div class="video-meta">
              <p>${escapeHtml(ui.videoCaption)}</p>
            </div>
          </section>`;
      }

      const mediaSatireRowHtml =
        rIdx === 0
          ? `
          <div class="media-satire-row${videoHtml ? '' : ' is-cartoon-only'}">
            ${videoHtml}
            ${cartoonHtml}
          </div>`
          : videoHtml;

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
          <div class="broadsheet-grid broadsheet-top">
            ${topArticlesHtml}
          </div>
          ${rIdx === 0 ? marketsHtml : ''}
          <div class="broadsheet-grid broadsheet-bottom">
            ${bottomArticlesHtml}
          </div>
          ${mediaSatireRowHtml}
        </section>`;
    })
    .join('\n');

  const archiveRowsHtml = archivedIssues
    .map((issue) => {
      const summary = getLocalizedIssueSummary(issue, edition.lang);
      const isCurrent = isCurrentPublishedIssue(issue, currentIssueNumber);
      const availableLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));
      const primaryLang: LangCode = issue.languages.includes(edition.lang)
        ? edition.lang
        : (availableLangs[0]?.code ?? 'de');
      const primaryHref = resolveIssueHref(issue.slug, primaryLang, archiveLinkContext, currentIssueSlug);

      const langChipsHtml = availableLangs
        .map((l) => {
          const isActiveLang = l.code === edition.lang;
          const href = resolveIssueHref(issue.slug, l.code, archiveLinkContext, currentIssueSlug);
          return `<a href="${href}" hreflang="${l.htmlLang}" class="archive-lang-link${
            isActiveLang ? ' is-active' : ''
          }"${isCurrent && isActiveLang ? ' aria-current="page"' : ''}><img src="${getFlagImagePath(
            l.code
          )}" alt="" class="archive-flag-img" width="16" height="11" /><span>${escapeHtml(l.nativeLabel)}</span></a>`;
        })
        .join('\n              ');

      return `
        <article class="archive-item">
          <div class="archive-item-meta">
            <div class="archive-item-meta-left">
              <span class="archive-issue-num">${escapeHtml(summary.issueLabel)}</span>
              <span class="nav-sep" aria-hidden="true">·</span>
              <span class="meta-mono">${escapeHtml(summary.dateLine)}</span>
            </div>
            ${isCurrent ? `<span class="archive-current-tag">${escapeHtml(archiveLabels.currentBadge)}</span>` : ''}
          </div>
          <h3 class="archive-item-title"><a href="${primaryHref}">${escapeHtml(summary.leadHeadline)}</a></h3>
          <div class="archive-lang-row no-print">
            <span class="archive-lang-label">${escapeHtml(archiveLabels.languagesLabel)}:</span>
            ${langChipsHtml}
          </div>
        </article>`;
    })
    .join('\n');

  const archiveSectionHtml = `
    <section id="archiv" class="archive-section" aria-labelledby="archiv-heading">
      <div class="archive-head">
        <div>
          <h2 id="archiv-heading">${escapeHtml(archiveLabels.heading)}</h2>
          <p class="archive-sub">${escapeHtml(archiveLabels.subheading)}</p>
        </div>
        <div class="archive-head-right">
          <span class="meta-mono">${escapeHtml(archiveLabels.issueCountLabel(archivedIssues.length))}</span>
          <a href="${resolveArchiveOverviewHref(archiveLinkContext)}" class="archive-all-link no-print">${escapeHtml(
    archiveLabels.allArchiveLink
  )} →</a>
        </div>
      </div>
      <div class="archive-list">
        ${archiveRowsHtml}
      </div>
    </section>`;

  const serializedImages = JSON.stringify(sharedImages).replace(/</g, '\\u003c');
  const serializedVideo = JSON.stringify(sharedVideoUrl || '').replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${langMeta.htmlLang}" data-edition-lang="${edition.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(edition.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(edition.metaDescription)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Noto+Serif+SC:wght@400;700&family=Noto+Serif+Thai:wght@400;700&family=Playfair+Display:ital,wght@0,700;0,900;1,600&family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
  <style>
    :root { --paper:#F8F5EE; --tint:#EFECE3; --ink:#161412; --muted:#524B42; --rule:#CBC4B6; --accent:#8B1E24; }
    * { box-sizing:border-box; }
    body { margin:0; background:var(--paper); color:var(--ink); font-family:'Source Serif 4','Noto Serif Thai','Noto Serif SC',Georgia,serif; line-height:1.65; }
    .page { max-width:1360px; margin:0 auto; padding:16px 24px 48px; }
    .flag-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid var(--rule); font-family:system-ui,sans-serif; font-size:12px; }
    .flag-list { display:flex; flex-wrap:wrap; align-items:center; gap:6px; }
    .flag-link { display:inline-flex; align-items:center; gap:6px; text-decoration:none; color:var(--muted); padding:4px 8px; border:1px solid transparent; transition:background .15s,border-color .15s; }
    .flag-link:hover { background:var(--tint); color:var(--ink); }
    .flag-link.is-active { border-color:var(--accent); background:var(--tint); color:var(--ink); font-weight:700; box-shadow:inset 0 -2px 0 var(--accent); }
    .flag-img { width:18px; height:12px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); flex-shrink:0; }
    .bar-actions { display:flex; align-items:center; gap:8px; }
    .print-btn { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; background:var(--accent); color:var(--paper); border:0; padding:6px 12px; cursor:pointer; }
    .print-btn:hover { background:#6E161B; }
    .masthead { text-align:center; padding:20px 0 14px; border-bottom:3px solid var(--ink); }
    .masthead-meta { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); text-transform:uppercase; }
    .masthead h1 { font-family:'Playfair Display',Georgia,serif; font-size:clamp(2.4rem,5vw,4.3rem); margin:8px 0 4px; letter-spacing:.04em; line-height:1; }
    .masthead-sub { font-family:system-ui,sans-serif; font-size:11px; letter-spacing:.2em; color:var(--accent); font-weight:700; text-transform:uppercase; }
    .rubric-nav { display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:8px 12px; padding:10px 4px; border-bottom:1px solid var(--ink); font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; }
    .rubric-nav a { text-decoration:none; color:var(--ink); }
    .rubric-nav a:hover { color:var(--accent); text-decoration:underline; }
    .nav-sep { color:#ADA596; font-weight:400; }
    .front-weather { display:grid; grid-template-columns:repeat(auto-fit,minmax(145px,1fr)); gap:10px; padding:12px; margin:16px 0 24px; background:var(--tint); border-top:1px solid var(--ink); border-bottom:1px solid var(--ink); }
    .weather-city { font-weight:700; font-size:13px; }
    .weather-temp { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:600; }
    .weather-desc { font-size:11px; color:var(--muted); }
    .rubric { border-top:3px solid var(--ink); padding-top:24px; margin-top:32px; }
    .rubric-head { display:flex; justify-content:space-between; align-items:baseline; border-bottom:1px solid var(--ink); padding-bottom:8px; margin-bottom:14px; }
    .rubric-head h2 { font-family:'Playfair Display',serif; font-size:28px; margin:0; }
    .rubric-sub { font-style:italic; font-size:13px; color:var(--muted); margin:2px 0 0; }
    .rubric-weather { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; padding:12px; background:var(--tint); border:1px solid var(--rule); margin-bottom:18px; font-size:12px; }
    .rubric-weather p { margin:4px 0 0; color:var(--muted); }
    .wday-grid { display:grid; grid-template-columns:repeat(3,minmax(110px,1fr)); gap:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .broadsheet-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
    .broadsheet-bottom { margin-top:24px; padding-top:24px; border-top:1px solid var(--rule); }
    .article { border-bottom:1px solid var(--rule); padding-bottom:18px; }
    .broadsheet-top .article, .broadsheet-bottom .article { border-bottom:0; padding-bottom:6px; }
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
    ${
      hasDraftPhotoPlaceholder
        ? `.ph-frame { border:1px dashed #8A8275; background:#F4F1E9; padding:22px; text-align:center; }
    .ph-path { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); margin:6px 0 0; }
    .prompt-box { background:#E9E4D8; border:1px solid var(--rule); border-top:0; padding:10px; font-family:'IBM Plex Mono',monospace; font-size:11px; }
    .prompt-label { font-family:system-ui,sans-serif; font-weight:700; font-size:10px; text-transform:uppercase; margin-bottom:4px; color:var(--muted); }`
        : ''
    }
    figcaption { font-size:12px; color:var(--muted); margin-top:6px; }
    .ai-tag { font-family:system-ui,sans-serif; font-size:10px; }
    .markets-banner { width:100%; margin:24px 0; padding:18px 20px; background:var(--tint); border-top:2px solid var(--ink); border-bottom:2px solid var(--ink); border-left:1px solid var(--rule); border-right:1px solid var(--rule); }
    .markets-head { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:8px; border-bottom:1px solid var(--ink); padding-bottom:8px; margin-bottom:14px; }
    .markets-head h3 { font-family:'Playfair Display',serif; font-size:21px; margin:0; }
    .markets-head p { margin:0; }
    .markets-cols { display:grid; grid-template-columns:repeat(3,1fr); gap:0; }
    .markets-col { padding:0 20px; border-left:1px solid var(--rule); min-width:0; }
    .markets-col:first-child { padding-left:0; border-left:0; }
    .markets-col:last-child { padding-right:0; }
    .markets-col-fuel { display:flex; flex-direction:column; justify-content:space-between; }
    .markets-banner h4 { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); border-bottom:1px solid var(--rule); padding-bottom:4px; margin:0 0 6px; }
    .markets-banner h4.markets-sub-h4 { margin-top:14px; padding-top:10px; border-top:1px solid #D6D0C4; }
    .markets-note { margin:14px 0 0; padding-top:8px; border-top:1px solid #D6D0C4; font-family:'IBM Plex Mono',monospace; font-size:10px; color:var(--muted); }
    .market-row { display:flex; justify-content:space-between; gap:8px; padding:5px 0; border-bottom:1px solid #DDD7C9; font-size:12px; }
    .market-val { text-align:right; font-family:'IBM Plex Mono',monospace; font-size:11px; white-space:nowrap; }
    .mono-sym, .meta-mono { font-family:'IBM Plex Mono',monospace; font-size:11px; color:var(--muted); }
    .delta-up { color:#185A37; } .delta-down { color:#8B1E24; }
    .media-satire-row { display:grid; grid-template-columns:2fr 1fr; gap:24px; align-items:stretch; margin-top:24px; padding-top:24px; border-top:1px solid var(--rule); }
    .media-satire-row.is-cartoon-only { display:flex; justify-content:center; }
    .media-satire-row.is-cartoon-only .cartoon-box { max-width:560px; width:100%; }
    .video-slot, .cartoon-box { margin:0; height:100%; display:flex; flex-direction:column; padding:16px 18px; border:1px solid var(--ink); background:var(--tint); }
    .video-head, .cartoon-head { display:flex; justify-content:space-between; align-items:baseline; gap:8px; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid var(--rule); }
    .video-head .box-kicker, .cartoon-head .box-kicker { margin:0; }
    .cartoon-box h3 { font-family:'Playfair Display',serif; font-size:19px; line-height:1.25; margin:0 0 12px; }
    .cartoon-frame { margin:auto 0; border:1px solid var(--ink); background:var(--paper); overflow:hidden; }
    .cartoon-frame img { width:100%; height:auto; display:block; }
    .cartoon-box figcaption { margin-top:12px; padding-top:10px; border-top:1px solid #D6D0C4; font-size:12px; color:#3A352E; line-height:1.5; }
    .video-live iframe, .video-live video { width:100%; aspect-ratio:16/9; border:1px solid var(--ink); display:block; }
    ${
      hasDraftVideoPlaceholder
        ? `.video-placeholder { border:1px dashed #8A8275; background:var(--paper); padding:28px; text-align:center; aspect-ratio:16/9; display:flex; flex-direction:column; justify-content:center; align-items:center; }`
        : ''
    }
    .video-meta { margin-top:12px; padding-top:10px; border-top:1px solid #D6D0C4; }
    .video-meta strong { display:block; font-family:'Playfair Display',serif; font-size:17px; line-height:1.25; color:var(--ink); }
    .video-meta p { margin:4px 0 0; font-style:italic; font-size:12px; color:var(--muted); }
    .box-kicker { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:var(--accent); margin-bottom:6px; }
    .archive-section { margin-top:44px; padding-top:24px; border-top:3px solid var(--ink); break-inside:avoid; }
    .archive-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; padding-bottom:12px; margin-bottom:18px; border-bottom:1px solid var(--ink); }
    .archive-head h2 { font-family:'Playfair Display',serif; font-size:26px; margin:0; line-height:1.15; }
    .archive-sub { font-style:italic; font-size:13px; color:var(--muted); margin:4px 0 0; }
    .archive-head-right { display:flex; flex-wrap:wrap; align-items:center; gap:14px; }
    .archive-all-link { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); text-underline-offset:4px; }
    .archive-all-link:hover { color:var(--ink); }
    .archive-list { border:1px solid var(--rule); background:#F3EFE6; }
    .archive-item { padding:16px 20px; border-bottom:1px solid var(--rule); }
    .archive-item:last-child { border-bottom:0; }
    .archive-item-meta { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px; }
    .archive-item-meta-left { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .archive-issue-num { font-family:'IBM Plex Mono',monospace; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--accent); }
    .archive-current-tag { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; background:var(--accent); color:var(--paper); padding:2px 8px; }
    .archive-item-title { font-family:'Playfair Display',serif; font-size:20px; line-height:1.28; margin:0 0 12px; }
    .archive-item-title a { color:var(--ink); text-decoration:none; }
    .archive-item-title a:hover { color:var(--accent); text-decoration:underline; text-underline-offset:4px; }
    .archive-lang-row { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; }
    .archive-lang-label { font-family:system-ui,sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.1em; color:#6E665B; margin-right:4px; }
    .archive-lang-link { display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border:1px solid var(--rule); background:var(--paper); color:#3A352E; text-decoration:none; font-family:system-ui,sans-serif; font-size:12px; transition:background .15s,border-color .15s,color .15s; }
    .archive-lang-link:hover { border-color:var(--ink); background:var(--ink); color:var(--paper); }
    .archive-lang-link.is-active { border-color:var(--accent); color:var(--ink); font-weight:700; box-shadow:inset 0 -2px 0 var(--accent); }
    .archive-lang-link.is-active:hover { background:var(--accent); color:var(--paper); }
    .archive-flag-img { width:16px; height:11px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); flex-shrink:0; }
    footer { margin-top:44px; padding:28px 32px 34px; border-top:3px solid var(--ink); border-left:1px solid var(--rule); border-right:1px solid var(--rule); border-bottom:1px solid var(--rule); background:var(--tint); font-size:13px; break-inside:avoid; }
    .impressum-head { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:12px; padding-bottom:14px; margin-bottom:18px; border-bottom:1px solid var(--ink); }
    .impressum-head h2 { font-family:'Playfair Display',serif; font-size:24px; margin:0; line-height:1.15; }
    .back-to-top { font-family:system-ui,sans-serif; font-size:12px; font-weight:600; color:var(--muted); text-decoration:none; }
    .back-to-top:hover { color:var(--accent); }
    .ai-notice { padding:14px 16px; background:var(--paper); border:1px solid var(--ink); font-size:14px; font-weight:600; line-height:1.55; margin-bottom:22px; }
    .impressum-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; font-size:12.5px; color:#3A352E; line-height:1.6; }
    .impressum-col h3 { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.12em; color:var(--accent); margin:0 0 8px; }
    .impressum-col p { margin:0 0 8px; }
    .impressum-intro { color:var(--muted); }
    .impressum-chief { font-family:system-ui,sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:var(--ink); margin-bottom:6px; }
    .impressum-address { font-style:normal; font-weight:600; color:var(--ink); line-height:1.45; margin-bottom:8px; }
    .impressum-contact-label { font-family:system-ui,sans-serif; font-size:10px; text-transform:uppercase; letter-spacing:.08em; color:#6E665B; margin-right:6px; }
    .impressum-mail { font-family:'IBM Plex Mono',monospace; font-size:12px; color:var(--ink); text-underline-offset:2px; }
    .impressum-mail:hover { color:var(--accent); }
    .impressum-links { margin-top:22px; padding-top:14px; border-top:1px solid var(--rule); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
    .footer-lang-list { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .footer-lang-link { display:inline-flex; align-items:center; gap:5px; font-family:system-ui,sans-serif; font-size:11px; text-decoration:none; color:var(--muted); padding:2px 4px; }
    .footer-lang-link:hover { color:var(--ink); }
    .footer-lang-link.is-active { font-weight:700; color:var(--accent); text-decoration:underline; text-underline-offset:4px; }
    .footer-flag-img { width:14px; height:10px; display:block; object-fit:cover; box-shadow:0 0 0 1px rgba(0,0,0,.15); }
    @media (max-width: 960px) {
      .broadsheet-grid, .markets-cols, .media-satire-row, .impressum-grid { grid-template-columns:1fr; }
      .markets-col { padding:14px 0 0; border-left:0; border-top:1px solid var(--rule); }
      .markets-col:first-child { padding-top:0; border-top:0; }
      .article.span-2 { grid-column:span 1; }
      .article-body.two-col-text { columns:1; }
      footer { padding:22px 18px; }
    }
    @media print {
      body { background:#fff; }
      .page { max-width:none; padding:0; }
      .flag-bar, .rubric-nav, .no-print { display:none !important; }
      .rubric { page-break-before:auto; }
      article, figure, aside { break-inside:avoid; }
    }
  </style>
</head>
<body id="top" data-active-lang="${edition.lang}">
  <div class="page">
    <!-- FLAGGENAUSWAHL: Zum manuellen Anpassen der aktiven Sprache einfach class="is-active" und data-active-lang verschieben -->
    <nav class="flag-bar" aria-label="${escapeHtml(ui.languageBarLabel)}">
      <div class="flag-list">
        ${flagLinksHtml}
      </div>
      <div class="bar-actions">
        <span class="meta-mono">${escapeHtml(ui.dateLine)}</span>
        <button type="button" class="print-btn no-print" onclick="window.print()">${escapeHtml(ui.printPdfButton)}</button>
      </div>
    </nav>

    <header class="masthead">
      <div class="masthead-meta">
        <span>${escapeHtml(ui.issueLine)}</span>
        <span>${escapeHtml(ui.editorInChiefLine)}</span>
        <span>${escapeHtml(ui.dateLine)}</span>
      </div>
      <h1>${escapeHtml(ui.mastheadTitle)}</h1>
      <div class="masthead-sub">${escapeHtml(ui.mastheadSubtitle)}</div>
    </header>

    <nav class="rubric-nav" aria-label="Rubriken">
      ${rubricNavHtml}
      <span class="nav-sep" aria-hidden="true">·</span>
      <a href="#archiv">${escapeHtml(archiveLabels.navLabel)}</a>
      <span class="nav-sep" aria-hidden="true">·</span>
      <a href="#impressum">${escapeHtml(ui.impressumHeading)}</a>
    </nav>

    <section class="front-weather">${frontWeatherHtml}</section>

    <main>${rubricsHtml}</main>

    ${archiveSectionHtml}

    <footer id="impressum">
      <div class="impressum-head">
        <h2>${escapeHtml(ui.impressumHeading)}</h2>
        <a href="#top" class="back-to-top no-print">↑ ${escapeHtml(ui.backToTopLabel)}</a>
      </div>
      <div class="ai-notice">${escapeHtml(ui.impressumAiNotice)}</div>
      <div class="impressum-grid">
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumResponsibleLabel)}</h3>
          <p class="impressum-intro">${escapeHtml(ui.impressumLegalIntro)}</p>
          <p class="impressum-chief">${escapeHtml(ui.editorInChiefLine)}</p>
          <address class="impressum-address">
            Stephan Schmidt<br>
            Liebigstraße 29<br>
            30163 Hannover<br>
            Deutschland
          </address>
          <p><span class="impressum-contact-label">${escapeHtml(ui.impressumContactLabel)}:</span><a href="mailto:stephan@trindo.de" class="impressum-mail">stephan@trindo.de</a></p>
        </div>
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumDisclaimerTitle)}</h3>
          <p>${escapeHtml(ui.impressumDisclaimerText)}</p>
        </div>
        <div class="impressum-col">
          <h3>${escapeHtml(ui.impressumCopyrightTitle)}</h3>
          <p>${escapeHtml(ui.impressumCopyrightText)}</p>
        </div>
      </div>
      <div class="impressum-links">
        <span class="meta-mono">${escapeHtml(ui.editionsLinkedNote)}</span>
        <div class="footer-lang-list no-print">
          ${footerFlagLinksHtml}
        </div>
      </div>
    </footer>
  </div>

  <!-- ZENTRALE MEDIEN-DATEI (einmal in shared-media.js oder in der deutschen Ausgabe gepflegt -> gilt für alle 7 HTML-Dateien) -->
  <script src="shared-media.js"></script>
  <script>
    (function () {
      var EMBEDDED_MEDIA = ${serializedImages};
      var EMBEDDED_VIDEO = ${serializedVideo};
      var STORAGE_KEY = '${SHARED_MEDIA_STORAGE_KEY}';
      var VIDEO_KEY = '${SHARED_VIDEO_STORAGE_KEY}';
      var fileConfig = (window.THAILAND_AKTUELL_MEDIA && window.THAILAND_AKTUELL_MEDIA.images) || {};
      var fileVideo = (window.THAILAND_AKTUELL_MEDIA && window.THAILAND_AKTUELL_MEDIA.videoUrl) || '';

      function isSafeImg(src) {
        if (!src || typeof src !== 'string') return false;
        var s = src.trim();
        if (!s || s.indexOf('..') !== -1) return false;
        return /^(\\/|img\\/|\\.\\/img\\/|https?:\\/\\/|data:image\\/)/i.test(s);
      }

      function readSaved() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { return {}; }
      }

      function renderSlots() {
        var merged = Object.assign({}, fileConfig, EMBEDDED_MEDIA, readSaved());
        document.querySelectorAll('[data-slot-id]').forEach(function (fig) {
          var id = fig.getAttribute('data-slot-id');
          var rawUrl = merged[id];
          var url = isSafeImg(rawUrl) ? rawUrl.trim() : '';
          var live = fig.querySelector('.photo-live');
          var img = live && live.querySelector('img');
          ${
            hasDraftPhotoPlaceholder
              ? `var ph = fig.querySelector('.photo-placeholder');
          if (url) {
            if (img && img.getAttribute('src') !== url) img.src = url;
            if (live) live.style.display = 'block';
            if (ph && ph.parentNode) ph.parentNode.removeChild(ph);
          } else if (ph) {
            if (live) live.style.display = 'none';
            ph.style.display = 'block';
          }`
              : `if (url) {
            if (img && img.getAttribute('src') !== url) img.src = url;
            if (live) live.style.display = 'block';
          }`
          }
        });
      }

      function renderVideo() {
        var savedVideo = '';
        try { savedVideo = localStorage.getItem(VIDEO_KEY) || ''; } catch (e) {}
        var raw = (savedVideo || EMBEDDED_VIDEO || fileVideo || '').trim();
        var section = document.querySelector('[data-video-slot]');
        if (!section || !raw || !/^https?:\\/\\//i.test(raw)) return;
        var live = section.querySelector('.video-live');
        if (!live) return;
        ${hasDraftVideoPlaceholder ? `var ph = section.querySelector('.video-placeholder');` : ''}
        var yt = raw.match(/(?:youtube\\.com\\/watch\\?v=|youtu\\.be\\/|youtube\\.com\\/embed\\/|youtube\\.com\\/shorts\\/)([a-zA-Z0-9_-]+)/);
        var vimeo = raw.match(/vimeo\\.com\\/(?:video\\/)?(\\d+)/);
        var targetSrc = '';
        var isDirectVideo = /\\.(mp4|webm|ogg)(\\?.*)?$/i.test(raw);
        if (yt) {
          targetSrc = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt[1]);
        } else if (vimeo) {
          targetSrc = 'https://player.vimeo.com/video/' + encodeURIComponent(vimeo[1]);
        } else if (isDirectVideo) {
          targetSrc = raw;
        } else {
          return;
        }
        var existingMedia = live.querySelector('iframe, video');
        if (!existingMedia || existingMedia.getAttribute('src') !== targetSrc) {
          live.textContent = '';
          if (isDirectVideo) {
            var vid = document.createElement('video');
            vid.src = targetSrc;
            vid.controls = true;
            live.appendChild(vid);
          } else {
            var iframe = document.createElement('iframe');
            iframe.src = targetSrc;
            iframe.allowFullscreen = true;
            iframe.title = 'Thailand Aktuell Video';
            live.appendChild(iframe);
          }
        }
        live.style.display = 'block';
        ${hasDraftVideoPlaceholder ? `if (ph && ph.parentNode) ph.parentNode.removeChild(ph);` : ''}
      }

      window.addEventListener('storage', function (e) {
        if (e.key === STORAGE_KEY || e.key === VIDEO_KEY || e.key === null) {
          renderSlots();
          renderVideo();
        }
      });

      renderSlots();
      renderVideo();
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
