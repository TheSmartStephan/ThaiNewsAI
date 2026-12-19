import fs from 'node:fs';
import path from 'node:path';
import {
  ARCHIVE_LABELS,
  ARCHIVE_RUBRIC_IDS,
  ARCHIVE_RUBRIC_LABELS,
  formatIsoDateForDisplay,
  formatLocalizedIssueNumber,
  getIssueIsoDate,
  parseIssueIsoDate,
  type LocalizedIssueSummary,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { EDITIONS } from '../data/editions/index';
import {
  CURRENT_ISSUE_DATE_LABEL,
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  ISSUES_ARCHIVE_DIR,
  SITE_BASE_URL,
  resolvePublicHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type LangCode, type MediaSlotId, type RubricId } from '../data/types';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';

export type ArchivedIssueMeta = PublishedIssueEntry;

export interface ArchiveSyncOptions {
  issueNumber?: number;
  slug?: string;
  dateLine?: string;
}

export interface ArchiveSyncResult {
  issueDir: string;
  archiveIndexPath: string;
  issueSlug: string;
  archivedIssues: ArchivedIssueMeta[];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractRubricHeadlinesFromHtml(html: string): Partial<Record<RubricId, string[]>> {
  const result: Partial<Record<RubricId, string[]>> = {};

  for (let i = 0; i < ARCHIVE_RUBRIC_IDS.length; i++) {
    const rubricId = ARCHIVE_RUBRIC_IDS[i];
    const startIdx = html.indexOf(`<section id="${rubricId}"`);
    if (startIdx < 0) continue;

    let endIdx = -1;
    if (i + 1 < ARCHIVE_RUBRIC_IDS.length) {
      endIdx = html.indexOf(`<section id="${ARCHIVE_RUBRIC_IDS[i + 1]}"`, startIdx);
    }
    if (endIdx < 0) {
      endIdx = html.indexOf('<section id="archiv"', startIdx);
    }
    if (endIdx < 0) {
      endIdx = html.indexOf('<footer', startIdx);
    }
    const chunk = endIdx > startIdx ? html.slice(startIdx, endIdx) : html.slice(startIdx);
    const headlines = [...chunk.matchAll(/<article[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>/g)]
      .map((m) => decodeHtmlEntities(m[1]).trim())
      .filter(Boolean);

    if (headlines.length > 0) {
      result[rubricId] = headlines;
    }
  }

  return result;
}

function extractLocalizedSummariesFromIssueDir(
  issueDir: string,
  issueNumber: number,
  availableLangs: LangCode[]
): Partial<Record<LangCode, LocalizedIssueSummary>> {
  const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};

  for (const lang of availableLangs) {
    const htmlPath = path.join(issueDir, `thailand-aktuell-${lang}.html`);
    if (!fs.existsSync(htmlPath)) continue;
    try {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const metaMatch = html.match(
        /<div class="masthead-meta">\s*<span>([^<]+)<\/span>\s*<span>([^<]+)<\/span>\s*<span>([^<]+)<\/span>/
      );
      const h3Match = html.match(/<article[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>/);
      const rawIssueLine = metaMatch ? decodeHtmlEntities(metaMatch[1]).trim() : '';
      const rawDateLine = metaMatch ? decodeHtmlEntities(metaMatch[3]).trim() : '';
      const leadHeadline = h3Match ? decodeHtmlEntities(h3Match[1]).trim() : '';
      const rubricHeadlines = extractRubricHeadlinesFromHtml(html);

      const issueLabel = rawIssueLine
        ? rawIssueLine.split('·')[0].trim()
        : formatLocalizedIssueNumber(issueNumber, lang);
      const dateLine = rawDateLine ? rawDateLine.split('·')[0].trim() : '';

      if (leadHeadline || dateLine) {
        localized[lang] = {
          issueLabel,
          dateLine: dateLine || `Ausgabe Nr. ${issueNumber}`,
          leadHeadline: leadHeadline || `THAILAND AKTUELL — ${issueLabel}`,
          ...(Object.keys(rubricHeadlines).length > 0 ? { rubricHeadlines } : {}),
        };
      }
    } catch {
      // Ignore individual unreadable file
    }
  }

  return localized;
}

function buildLocalizedSummariesFromCurrentEditions(
  issueNumber: number
): Partial<Record<LangCode, LocalizedIssueSummary>> {
  const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const issueLabel = edition.ui.issueLine.split('·')[0].trim() || formatLocalizedIssueNumber(issueNumber, lang.code);
    const dateLine = edition.ui.dateLine.split('·')[0].trim();
    const leadHeadline = edition.rubrics[0]?.articles[0]?.headline ?? edition.metaTitle;
    const rubricHeadlines: Partial<Record<RubricId, string[]>> = {};
    for (const rubric of edition.rubrics) {
      rubricHeadlines[rubric.id] = rubric.articles.map((a) => a.headline);
    }
    localized[lang.code] = {
      issueLabel,
      dateLine,
      leadHeadline,
      rubricHeadlines,
    };
  }
  return localized;
}

function assertSafeSlug(slug: string): string {
  if (!/^ausgabe-[a-z0-9-]+$/i.test(slug) || slug.includes('..')) {
    throw new Error(`Ungültiger Ausgaben-Ordnername: ${slug}`);
  }
  return slug;
}

const HTTPS_ENFORCE_SCRIPT =
  `<script>(function(){var h=location.hostname;var isLocal=!h||h==='localhost'||h==='127.0.0.1'||/^192\\.168\\.|^10\\./.test(h);if(!isLocal){if(location.protocol==='http:'){location.replace('https://'+location.host+location.pathname+location.search+location.hash);return;}var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content='upgrade-insecure-requests';document.head.appendChild(m);}})();</script>`;

/**
 * Generates an entry `index.html` inside `ausgaben/ausgabe-N/` that forwards straight to
 * `thailand-aktuell-de.html` while offering immediate language links as fallback.
 */
export function buildIssueRedirectHtml(meta: ArchivedIssueMeta): string {
  const target = 'thailand-aktuell-de.html';
  const canonicalUrl = resolvePublicHttpsUrl(target, meta.slug, SITE_BASE_URL);
  const links = LANGUAGES.map(
    (l) =>
      `<a class="lang-link" href="thailand-aktuell-${l.code}.html"><img src="img/flag-${l.code}.svg" alt="" width="18" height="12" />${escapeHtml(
        l.nativeLabel
      )}</a>`
  ).join('\n      ');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${HTTPS_ENFORCE_SCRIPT}
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <title>${escapeHtml(meta.title)}</title>
  <script>window.location.replace(${JSON.stringify(target)});</script>
  <style>
    body { font-family: Georgia, 'Times New Roman', serif; background: #faf6ee; color: #161412; margin: 0; padding: 36px 20px; }
    .card { max-width: 680px; margin: 0 auto; background: #fffdf8; border: 1px solid #d4cab8; border-top: 4px solid #161412; padding: 28px; }
    h1 { margin: 0 0 8px; font-size: 28px; letter-spacing: .04em; }
    p { margin: 0 0 18px; color: #544d42; font-size: 15px; }
    .links { display: flex; flex-wrap: wrap; gap: 10px; }
    .lang-link { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border: 1px solid #161412; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 600; }
    .lang-link:hover { background: #161412; color: #fff; }
  </style>
</head>
<body>
  <main class="card">
    <h1>THAILAND AKTUELL — Ausgabe Nr. ${meta.issueNumber}</h1>
    <p>${escapeHtml(meta.dateLine)} · <a href="${target}">Zur deutschen Hauptausgabe</a></p>
    <div class="links">
      ${links}
    </div>
  </main>
</body>
</html>
`;
}

/**
 * Generates `ausgaben/index.html` which automatically forwards directly to the
 * German edition of the newest archived issue (`ausgabe-N/thailand-aktuell-de.html`).
 */
export function buildLatestIssueRedirectHtml(issues: ArchivedIssueMeta[]): string {
  const latest = issues[0];
  if (!latest) {
    return buildArchiveIndexHtml(issues);
  }
  const target = `${encodeURIComponent(latest.slug)}/thailand-aktuell-de.html`;
  const canonicalUrl = resolvePublicHttpsUrl(target, undefined, SITE_BASE_URL);

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${HTTPS_ENFORCE_SCRIPT}
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <title>${escapeHtml(latest.title)}</title>
  <script>window.location.replace(${JSON.stringify(target)});</script>
  <style>
    body { font-family: Georgia, 'Times New Roman', serif; background: #faf6ee; color: #161412; margin: 0; padding: 36px 20px; }
    .card { max-width: 680px; margin: 0 auto; background: #fffdf8; border: 1px solid #d4cab8; border-top: 4px solid #161412; padding: 28px; }
    h1 { margin: 0 0 8px; font-size: 28px; letter-spacing: .04em; }
    p { margin: 0 0 18px; color: #544d42; font-size: 15px; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn { display: inline-flex; align-items: center; padding: 8px 14px; border: 1px solid #161412; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 600; }
    .btn-primary { background: #161412; color: #fff; }
    .btn:hover { background: #8c1d18; border-color: #8c1d18; color: #fff; }
  </style>
</head>
<body>
  <main class="card">
    <h1>THAILAND AKTUELL — Ausgabe Nr. ${latest.issueNumber}</h1>
    <p>${escapeHtml(latest.dateLine)} · Weiterleitung zur aktuellen deutschen Ausgabe…</p>
    <div class="actions">
      <a class="btn btn-primary" href="${target}">Aktuelle Ausgabe (Deutsch) öffnen</a>
      <a class="btn" href="archiv.html">Alle Ausgaben im Archiv</a>
    </div>
  </main>
</body>
</html>
`;
}

/**
 * Builds the classic broadsheet-styled archive overview (`ausgaben/archiv.html`) listing every
 * archived issue folder (`ausgabe-N`) newest first.
 */
export function buildArchiveIndexHtml(issues: ArchivedIssueMeta[]): string {
  const deLabels = ARCHIVE_LABELS.de;
  const deRubricLabels = ARCHIVE_RUBRIC_LABELS.de;

  const uniqueDates = Array.from(
    new Set(issues.map((i) => getIssueIsoDate(i)).filter(Boolean))
  ).sort((a, b) => b.localeCompare(a));

  const dateOptionsHtml = uniqueDates
    .map((iso) => `<option value="${escapeHtml(iso)}">${escapeHtml(formatIsoDateForDisplay(iso, 'de'))}</option>`)
    .join('\n          ');

  const rubricOptionsHtml = ARCHIVE_RUBRIC_IDS.map(
    (rId) => `<option value="${rId}">${escapeHtml(deRubricLabels[rId])}</option>`
  ).join('\n          ');

  const archiveSearchData = issues.map((issue) => {
    const isoDate = getIssueIsoDate(issue);
    const rubricHeadlines = issue.localized?.de?.rubricHeadlines ?? {};
    return {
      slug: issue.slug,
      issueNumber: issue.issueNumber,
      issueLabel: `Ausgabe Nr. ${issue.issueNumber}`,
      dateLine: issue.dateLine,
      isoDate,
      displayDate: formatIsoDateForDisplay(isoDate, 'de'),
      leadHeadline: issue.leadHeadline,
      hrefBase: `${encodeURIComponent(issue.slug)}/thailand-aktuell-de.html`,
      rubricHeadlines,
    };
  });

  const serializedSearchData = JSON.stringify(archiveSearchData).replace(/</g, '\\u003c');
  const serializedRubricLabels = JSON.stringify(deRubricLabels).replace(/</g, '\\u003c');

  const rowsHtml = issues
    .map((issue) => {
      const isoDate = getIssueIsoDate(issue);
      const langLinks = LANGUAGES.filter((l) => issue.languages.includes(l.code))
        .map(
          (l) =>
            `<a class="lang-btn" href="${encodeURIComponent(issue.slug)}/thailand-aktuell-${l.code}.html"><img src="${encodeURIComponent(
              issue.slug
            )}/img/flag-${l.code}.svg" alt="" width="16" height="11" /><span>${escapeHtml(l.nativeLabel)}</span></a>`
        )
        .join('\n          ');

      return `
      <article class="issue-card" data-archive-slug="${escapeHtml(issue.slug)}" data-archive-date="${escapeHtml(isoDate)}">
        <div class="issue-meta">
          <span class="issue-num">Ausgabe Nr. ${issue.issueNumber}</span>
          <span class="issue-date">${escapeHtml(issue.dateLine)}</span>
        </div>
        <h2><a data-archive-primary-link="true" href="${encodeURIComponent(issue.slug)}/thailand-aktuell-de.html">${escapeHtml(issue.leadHeadline)}</a></h2>
        <div class="archive-matches" data-archive-matches="true" style="display:none"></div>
        <div class="lang-row">
          ${langLinks}
        </div>
      </article>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${HTTPS_ENFORCE_SCRIPT}
  <link rel="canonical" href="${escapeHtml(resolvePublicHttpsUrl('archiv.html', undefined, SITE_BASE_URL))}" />
  <title>THAILAND AKTUELL — Ausgaben-Archiv</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #faf6ee; color: #161412; font-family: Georgia, 'Times New Roman', serif; line-height: 1.55; }
    .sheet { max-width: 980px; margin: 28px auto; background: #fffdf8; border: 1px solid #d4cab8; padding: 36px 32px; }
    header { text-align: center; border-bottom: 3px double #161412; padding-bottom: 18px; margin-bottom: 22px; }
    .kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: #8c1d18; font-weight: 700; }
    h1 { margin: 6px 0 4px; font-size: 42px; letter-spacing: .04em; line-height: 1.05; }
    .sub { margin: 0; font-size: 14px; color: #5c5448; font-style: italic; }
    .filter-bar { display: grid; grid-template-columns: 1.5fr 1fr 1fr auto; gap: 10px; align-items: end; padding: 14px 16px; margin-bottom: 20px; background: #f3efe6; border: 1px solid #c9beaa; border-top: 2px solid #161412; font-family: system-ui, sans-serif; }
    .filter-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .filter-field label { font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #5c5448; }
    .filter-field input, .filter-field select { width: 100%; padding: 8px 10px; font-family: system-ui, sans-serif; font-size: 13px; color: #161412; background: #fffdf8; border: 1px solid #9a9184; }
    .filter-field input:focus, .filter-field select:focus { outline: none; border-color: #8c1d18; }
    .filter-reset { padding: 8px 12px; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; color: #161412; background: #fffdf8; border: 1px solid #161412; cursor: pointer; white-space: nowrap; }
    .filter-reset:hover { background: #161412; color: #fff; }
    .filter-status { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #5c5448; margin: 0 0 12px; }
    .issue-card { border: 1px solid #d4cab8; background: #fffdf8; padding: 20px 22px; margin-bottom: 14px; }
    .issue-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-family: system-ui, sans-serif; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: #5c5448; margin-bottom: 8px; }
    .issue-num { color: #8c1d18; font-weight: 700; }
    .issue-card h2 { margin: 0 0 12px; font-size: 22px; line-height: 1.28; }
    .issue-card h2 a { color: #161412; text-decoration: none; }
    .issue-card h2 a:hover { color: #8c1d18; text-decoration: underline; }
    .archive-matches { margin: 0 0 14px; padding: 10px 14px; background: #faf6ee; border-left: 3px solid #8c1d18; }
    .archive-matches-title { font-family: system-ui, sans-serif; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: #8c1d18; margin: 0 0 6px; }
    .archive-matches ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
    .archive-matches li { font-size: 13.5px; line-height: 1.4; }
    .archive-matches a { color: #161412; text-decoration: none; }
    .archive-matches a:hover { color: #8c1d18; text-decoration: underline; }
    .match-rubric { font-family: system-ui, sans-serif; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: #5c5448; margin-right: 6px; }
    .empty-state { padding: 28px 20px; text-align: center; background: #f3efe6; border: 1px solid #d4cab8; }
    .empty-state h3 { margin: 0 0 6px; font-size: 18px; }
    .empty-state p { margin: 0 0 14px; font-size: 14px; color: #5c5448; }
    .lang-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .lang-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid #c9beaa; background: #faf6ee; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; }
    .lang-btn:hover { border-color: #161412; background: #161412; color: #fff; }
    footer { margin-top: 24px; padding-top: 14px; border-top: 2px solid #161412; font-family: system-ui, sans-serif; font-size: 12px; color: #5c5448; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
    @media (max-width: 760px) { .filter-bar { grid-template-columns: 1fr; } .sheet { padding: 22px 16px; } }
  </style>
</head>
<body>
  <div class="sheet">
    <header>
      <div class="kicker">Unabhängige digitale Tageszeitung · Archiv</div>
      <h1>THAILAND AKTUELL</h1>
      <p class="sub">Alle veröffentlichten Ausgaben im eigenen Unterordner — dauerhaft archiviert</p>
    </header>
    <div class="filter-bar" role="search" aria-label="Archiv durchsuchen und filtern">
      <div class="filter-field">
        <label for="archive-search-input">${escapeHtml(deLabels.searchLabel)}</label>
        <input id="archive-search-input" type="search" data-archive-search="true" placeholder="${escapeHtml(deLabels.searchPlaceholder)}" />
      </div>
      <div class="filter-field">
        <label for="archive-date-select">${escapeHtml(deLabels.dateFilterLabel)}</label>
        <select id="archive-date-select" data-archive-date-filter="true">
          <option value="">${escapeHtml(deLabels.allDatesOption)}</option>
          ${dateOptionsHtml}
        </select>
      </div>
      <div class="filter-field">
        <label for="archive-rubric-select">${escapeHtml(deLabels.rubricFilterLabel)}</label>
        <select id="archive-rubric-select" data-archive-rubric-filter="true">
          <option value="">${escapeHtml(deLabels.allRubricsOption)}</option>
          ${rubricOptionsHtml}
        </select>
      </div>
      <button type="button" class="filter-reset" data-archive-reset="true" style="display:none">${escapeHtml(deLabels.resetFiltersLabel)}</button>
    </div>
    <p class="filter-status" data-archive-count="true">${escapeHtml(deLabels.issueCountLabel(issues.length))}</p>
    <main data-archive-list="true">
      ${rowsHtml}
      <div class="empty-state" data-archive-empty="true" style="display:none">
        <h3>${escapeHtml(deLabels.noResultsHeading)}</h3>
        <p>${escapeHtml(deLabels.noResultsBody)}</p>
        <button type="button" class="filter-reset" data-archive-reset="true">${escapeHtml(deLabels.resetFiltersLabel)}</button>
      </div>
    </main>
    <footer>
      <span>Chefredakteur: Stephan Schmidt · Liebigstraße 29, 30163 Hannover</span>
      <span data-archive-footer-count="true">${issues.length} archivierte ${issues.length === 1 ? 'Ausgabe' : 'Ausgaben'}</span>
    </footer>
  </div>
  <script>
    (function () {
      var ISSUES = ${serializedSearchData};
      var RUBRIC_LABELS = ${serializedRubricLabels};
      var RUBRIC_IDS = Object.keys(RUBRIC_LABELS);
      var searchInput = document.querySelector('[data-archive-search]');
      var dateSelect = document.querySelector('[data-archive-date-filter]');
      var rubricSelect = document.querySelector('[data-archive-rubric-filter]');
      var resetBtns = document.querySelectorAll('[data-archive-reset]');
      var countEl = document.querySelector('[data-archive-count]');
      var emptyEl = document.querySelector('[data-archive-empty]');

      function applyFilter() {
        var q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
        var tokens = q ? q.split(/\\s+/).filter(Boolean) : [];
        var selectedDate = dateSelect ? dateSelect.value : '';
        var selectedRubric = rubricSelect ? rubricSelect.value : '';
        var hasFilter = Boolean(tokens.length || selectedDate || selectedRubric);
        var visibleCount = 0;

        resetBtns.forEach(function (btn) {
          if (btn.closest('.filter-bar')) btn.style.display = hasFilter ? 'inline-block' : 'none';
        });

        ISSUES.forEach(function (issue) {
          var card = document.querySelector('[data-archive-slug="' + issue.slug + '"]');
          if (!card) return;
          var show = true;
          var matched = [];
          var rubricsMap = issue.rubricHeadlines || {};

          if (selectedDate && issue.isoDate !== selectedDate) {
            show = false;
          }

          if (show && selectedRubric) {
            var list = rubricsMap[selectedRubric] || [];
            if (!tokens.length) {
              list.forEach(function (h) { matched.push({ rubricId: selectedRubric, headline: h }); });
            } else {
              var meta = [issue.issueLabel, issue.dateLine, issue.isoDate, issue.displayDate, RUBRIC_LABELS[selectedRubric] || ''].join(' ').toLowerCase();
              list.forEach(function (h) {
                var corpus = h.toLowerCase() + ' ' + meta;
                if (tokens.every(function (t) { return corpus.indexOf(t) !== -1; })) {
                  matched.push({ rubricId: selectedRubric, headline: h });
                }
              });
              if (!matched.length) show = false;
            }
          } else if (show && tokens.length) {
            var allMeta = [issue.issueLabel, issue.dateLine, issue.isoDate, issue.displayDate, issue.leadHeadline].join(' ').toLowerCase();
            var allText = allMeta;
            RUBRIC_IDS.forEach(function (rId) {
              var list = rubricsMap[rId] || [];
              var rName = (RUBRIC_LABELS[rId] || '').toLowerCase();
              allText += ' ' + rName + ' ' + list.join(' ').toLowerCase();
              list.forEach(function (h) {
                var c = h.toLowerCase() + ' ' + rName;
                if (tokens.every(function (t) { return c.indexOf(t) !== -1; })) {
                  matched.push({ rubricId: rId, headline: h });
                }
              });
            });
            if (!matched.length && !tokens.every(function (t) { return allText.indexOf(t) !== -1; })) {
              show = false;
            }
          }

          card.style.display = show ? '' : 'none';
          var primaryLink = card.querySelector('[data-archive-primary-link]');
          if (primaryLink) {
            primaryLink.setAttribute('href', issue.hrefBase + (selectedRubric ? '#' + selectedRubric : ''));
          }
          var box = card.querySelector('[data-archive-matches]');
          if (box) {
            box.textContent = '';
            if (show && matched.length) {
              var title = document.createElement('div');
              title.className = 'archive-matches-title';
              title.textContent = selectedRubric ? ('Beiträge in ' + (RUBRIC_LABELS[selectedRubric] || selectedRubric)) : 'Passende Beiträge in dieser Ausgabe';
              box.appendChild(title);
              var ul = document.createElement('ul');
              matched.slice(0, 6).forEach(function (m) {
                var li = document.createElement('li');
                if (!selectedRubric) {
                  var tag = document.createElement('span');
                  tag.className = 'match-rubric';
                  tag.textContent = '[' + (RUBRIC_LABELS[m.rubricId] || m.rubricId) + ']';
                  li.appendChild(tag);
                }
                var a = document.createElement('a');
                a.href = issue.hrefBase + '#' + m.rubricId;
                a.textContent = m.headline;
                li.appendChild(a);
                ul.appendChild(li);
              });
              box.appendChild(ul);
              box.style.display = 'block';
            } else {
              box.style.display = 'none';
            }
          }
          if (show) visibleCount += 1;
        });

        if (countEl) {
          countEl.textContent = visibleCount === ISSUES.length
            ? (ISSUES.length + ' ' + (ISSUES.length === 1 ? 'Ausgabe' : 'Ausgaben'))
            : (visibleCount + ' von ' + ISSUES.length + ' Ausgaben');
        }
        if (emptyEl) {
          emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      }

      if (searchInput) searchInput.addEventListener('input', applyFilter);
      if (dateSelect) dateSelect.addEventListener('change', applyFilter);
      if (rubricSelect) rubricSelect.addEventListener('change', applyFilter);
      resetBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (searchInput) searchInput.value = '';
          if (dateSelect) dateSelect.value = '';
          if (rubricSelect) rubricSelect.value = '';
          applyFilter();
        });
      });
    })();
  </script>
</body>
</html>
`;
}

/**
 * Scans `ausgaben/ausgabe-*` folders on disk so older issues remain listed and untouched.
 */
export function listArchivedIssues(rootDir: string): ArchivedIssueMeta[] {
  const archiveRoot = path.resolve(rootDir, ISSUES_ARCHIVE_DIR);
  if (!fs.existsSync(archiveRoot)) return [];

  const entries = fs.readdirSync(archiveRoot, { withFileTypes: true });
  const results: ArchivedIssueMeta[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || !/^ausgabe-/i.test(entry.name)) continue;
    const slug = entry.name;
    const issueDir = path.join(archiveRoot, slug);
    const metaPath = path.join(issueDir, 'issue-meta.json');

    const availableLangs = LANGUAGES.filter((l) =>
      fs.existsSync(path.join(issueDir, `thailand-aktuell-${l.code}.html`))
    ).map((l) => l.code);

    if (fs.existsSync(metaPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as ArchivedIssueMeta;
        if (parsed && typeof parsed.issueNumber === 'number' && typeof parsed.slug === 'string') {
          const langs = (
            Array.isArray(parsed.languages) && parsed.languages.length > 0
              ? parsed.languages.filter((c): c is LangCode => LANGUAGES.some((l) => l.code === c))
              : availableLangs
          ) as LangCode[];
          const hasRubricsInParsed =
            parsed.localized &&
            langs.every((c) => {
              const entry = parsed.localized?.[c];
              return Boolean(entry && entry.rubricHeadlines && Object.keys(entry.rubricHeadlines).length >= 8);
            });
          const extracted = hasRubricsInParsed
            ? {}
            : extractLocalizedSummariesFromIssueDir(issueDir, parsed.issueNumber, langs);
          const localized: Partial<Record<LangCode, LocalizedIssueSummary>> = {};
          for (const langCode of langs) {
            const existingSummary = parsed.localized?.[langCode];
            const extractedSummary = extracted[langCode];
            if (existingSummary || extractedSummary) {
              localized[langCode] = {
                issueLabel: existingSummary?.issueLabel ?? extractedSummary?.issueLabel ?? formatLocalizedIssueNumber(parsed.issueNumber, langCode),
                dateLine: existingSummary?.dateLine ?? extractedSummary?.dateLine ?? parsed.dateLine,
                leadHeadline: existingSummary?.leadHeadline ?? extractedSummary?.leadHeadline ?? parsed.leadHeadline,
                ...(existingSummary?.rubricHeadlines || extractedSummary?.rubricHeadlines
                  ? { rubricHeadlines: existingSummary?.rubricHeadlines ?? extractedSummary?.rubricHeadlines }
                  : {}),
              };
            }
          }
          const isoDate =
            parsed.isoDate ||
            parseIssueIsoDate(localized.de?.dateLine ?? parsed.dateLine);
          results.push({
            ...parsed,
            ...(isoDate ? { isoDate } : {}),
            languages: langs,
            localized,
          });
          continue;
        }
      } catch {
        // Fall through to directory inspection
      }
    }

    const numMatch = slug.match(/ausgabe-(\d+)/i);
    const issueNumber = numMatch ? Number(numMatch[1]) : 0;

    if (availableLangs.length > 0) {
      const localized = extractLocalizedSummariesFromIssueDir(issueDir, issueNumber, availableLangs);
      const dateLine = localized.de?.dateLine ?? `Ausgabe Nr. ${issueNumber || slug}`;
      const isoDate = parseIssueIsoDate(dateLine);
      results.push({
        issueNumber,
        slug,
        ...(isoDate ? { isoDate } : {}),
        dateLine,
        title: `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        leadHeadline: localized.de?.leadHeadline ?? `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        photoCount: 0,
        languages: availableLangs,
        localized,
      });
    }
  }

  return results.sort((a, b) => b.issueNumber - a.issueNumber || b.slug.localeCompare(a.slug));
}

/**
 * Writes the complete, self-contained current issue into `ausgaben/ausgabe-N/`
 * (7 HTML editions, `index.html`, `shared-media.js`, `issue-meta.json`, and `img/`)
 * without modifying any other archived issue folders, and updates `ausgaben/index.html`.
 */
export function syncCurrentIssueArchive(
  rootDir: string,
  staticImages: Partial<Record<MediaSlotId, string>>,
  videoUrl: string,
  options: ArchiveSyncOptions = {}
): ArchiveSyncResult {
  const issueNumber = options.issueNumber ?? CURRENT_ISSUE_NUMBER;
  const slug = assertSafeSlug(options.slug ?? (options.issueNumber ? `ausgabe-${options.issueNumber}` : CURRENT_ISSUE_SLUG));
  const dateLine = options.dateLine ?? CURRENT_ISSUE_DATE_LABEL;

  const archiveRoot = path.resolve(rootDir, ISSUES_ARCHIVE_DIR);
  const issueDir = path.resolve(archiveRoot, slug);
  if (!issueDir.startsWith(archiveRoot + path.sep)) {
    throw new Error('Ungültiger Archivpfad.');
  }
  const issueImgDir = path.join(issueDir, 'img');
  fs.mkdirSync(issueImgDir, { recursive: true });

  // Mirror current root /img/ assets into ausgaben/ausgabe-N/img/ (only touching this issue's folder)
  const rootImgDir = path.resolve(rootDir, 'img');
  const copiedFiles = new Set<string>();
  if (fs.existsSync(rootImgDir)) {
    for (const entry of fs.readdirSync(rootImgDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const src = path.join(rootImgDir, entry.name);
      const dest = path.join(issueImgDir, entry.name);
      fs.copyFileSync(src, dest);
      copiedFiles.add(entry.name);
    }
    // Remove stale photo_* or video_* files inside THIS issue's img folder if removed in root /img/
    for (const existing of fs.readdirSync(issueImgDir, { withFileTypes: true })) {
      if (
        existing.isFile() &&
        (existing.name.startsWith('photo_') || existing.name.startsWith('video_')) &&
        !copiedFiles.has(existing.name)
      ) {
        fs.unlinkSync(path.join(issueImgDir, existing.name));
      }
    }
  }

  // Write shared-media.js inside ausgaben/ausgabe-N/
  fs.writeFileSync(
    path.join(issueDir, 'shared-media.js'),
    buildSharedMediaScript(staticImages, videoUrl),
    'utf8'
  );

  const deLead = EDITIONS.de.rubrics[0]?.articles[0]?.headline ?? EDITIONS.de.metaTitle;
  const isoDate = parseIssueIsoDate(dateLine);
  const meta: ArchivedIssueMeta = {
    issueNumber,
    slug,
    ...(isoDate ? { isoDate } : {}),
    dateLine,
    title: EDITIONS.de.metaTitle,
    leadHeadline: deLead,
    photoCount: Object.values(staticImages).filter(Boolean).length,
    languages: LANGUAGES.map((l) => l.code),
    localized: buildLocalizedSummariesFromCurrentEditions(issueNumber),
  };

  // Persist current issue-meta.json first so listArchivedIssues includes this issue + all previous ones
  fs.writeFileSync(path.join(issueDir, 'issue-meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(issueDir, 'index.html'), buildIssueRedirectHtml(meta), 'utf8');

  // Collect all archived issues (newest first) without modifying any older issue directories
  const archivedIssues = listArchivedIssues(rootDir);

  // Write all 7 standalone HTML editions inside ausgaben/ausgabe-N/ with archive list before Impressum
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, staticImages, videoUrl, {
      archivedIssues,
      linkContext: 'archive-issue',
      currentIssueSlug: slug,
      currentIssueNumber: issueNumber,
    });
    fs.writeFileSync(path.join(issueDir, `thailand-aktuell-${lang.code}.html`), html, 'utf8');
  }

  // Rebuild ausgaben/index.html (direct redirect to newest German edition) and ausgaben/archiv.html (full archive)
  const archiveIndexPath = path.join(archiveRoot, 'index.html');
  const archiveListPath = path.join(archiveRoot, 'archiv.html');
  fs.writeFileSync(archiveIndexPath, buildLatestIssueRedirectHtml(archivedIssues), 'utf8');
  fs.writeFileSync(archiveListPath, buildArchiveIndexHtml(archivedIssues), 'utf8');

  return {
    issueDir,
    archiveIndexPath,
    issueSlug: slug,
    archivedIssues,
  };
}
