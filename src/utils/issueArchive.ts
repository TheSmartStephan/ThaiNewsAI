import fs from 'node:fs';
import path from 'node:path';
import { EDITIONS } from '../data/editions/index';
import {
  CURRENT_ISSUE_DATE_LABEL,
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  ISSUES_ARCHIVE_DIR,
} from '../data/sharedMedia';
import { LANGUAGES, type MediaSlotId } from '../data/types';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';

export interface ArchivedIssueMeta {
  issueNumber: number;
  slug: string;
  dateLine: string;
  title: string;
  leadHeadline: string;
  photoCount: number;
  languages: string[];
}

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

function assertSafeSlug(slug: string): string {
  if (!/^ausgabe-[a-z0-9-]+$/i.test(slug) || slug.includes('..')) {
    throw new Error(`Ungültiger Ausgaben-Ordnername: ${slug}`);
  }
  return slug;
}

/**
 * Generates an entry `index.html` inside `ausgaben/ausgabe-N/` that forwards straight to
 * `thailand-aktuell-de.html` while offering immediate language links as fallback.
 */
export function buildIssueRedirectHtml(meta: ArchivedIssueMeta): string {
  const target = 'thailand-aktuell-de.html';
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
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${target}" />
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

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${target}" />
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
  const rowsHtml = issues
    .map((issue) => {
      const langLinks = LANGUAGES.filter((l) => issue.languages.includes(l.code))
        .map(
          (l) =>
            `<a class="lang-btn" href="${encodeURIComponent(issue.slug)}/thailand-aktuell-${l.code}.html"><img src="${encodeURIComponent(
              issue.slug
            )}/img/flag-${l.code}.svg" alt="" width="16" height="11" /><span>${escapeHtml(l.nativeLabel)}</span></a>`
        )
        .join('\n          ');

      return `
      <article class="issue-card">
        <div class="issue-meta">
          <span class="issue-num">Ausgabe Nr. ${issue.issueNumber}</span>
          <span class="issue-date">${escapeHtml(issue.dateLine)}</span>
        </div>
        <h2><a href="${encodeURIComponent(issue.slug)}/thailand-aktuell-de.html">${escapeHtml(issue.leadHeadline)}</a></h2>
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
  <title>THAILAND AKTUELL — Ausgaben-Archiv</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #faf6ee; color: #161412; font-family: Georgia, 'Times New Roman', serif; line-height: 1.55; }
    .sheet { max-width: 980px; margin: 28px auto; background: #fffdf8; border: 1px solid #d4cab8; padding: 36px 32px; }
    header { text-align: center; border-bottom: 3px double #161412; padding-bottom: 18px; margin-bottom: 28px; }
    .kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: #8c1d18; font-weight: 700; }
    h1 { margin: 6px 0 4px; font-size: 42px; letter-spacing: .04em; line-height: 1.05; }
    .sub { margin: 0; font-size: 14px; color: #5c5448; font-style: italic; }
    .issue-card { border-bottom: 1px solid #d4cab8; padding: 20px 0; }
    .issue-card:last-of-type { border-bottom: none; }
    .issue-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-family: system-ui, sans-serif; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: #5c5448; margin-bottom: 8px; }
    .issue-num { color: #8c1d18; font-weight: 700; }
    .issue-card h2 { margin: 0 0 14px; font-size: 22px; line-height: 1.28; }
    .issue-card h2 a { color: #161412; text-decoration: none; }
    .issue-card h2 a:hover { color: #8c1d18; text-decoration: underline; }
    .lang-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .lang-btn { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border: 1px solid #c9beaa; background: #faf6ee; color: #161412; text-decoration: none; font-family: system-ui, sans-serif; font-size: 12px; font-weight: 600; }
    .lang-btn:hover { border-color: #161412; background: #161412; color: #fff; }
    footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid #d4cab8; font-family: system-ui, sans-serif; font-size: 12px; color: #5c5448; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
  </style>
</head>
<body>
  <div class="sheet">
    <header>
      <div class="kicker">Unabhängige digitale Tageszeitung · Archiv</div>
      <h1>THAILAND AKTUELL</h1>
      <p class="sub">Alle veröffentlichten Ausgaben im eigenen Unterordner — dauerhaft archiviert</p>
    </header>
    <main>
      ${rowsHtml}
    </main>
    <footer>
      <span>Chefredakteur: Stephan Schmidt · Liebigstraße 29, 30163 Hannover</span>
      <span>${issues.length} archivierte ${issues.length === 1 ? 'Ausgabe' : 'Ausgaben'}</span>
    </footer>
  </div>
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

    if (fs.existsSync(metaPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as ArchivedIssueMeta;
        if (parsed && typeof parsed.issueNumber === 'number' && typeof parsed.slug === 'string') {
          results.push(parsed);
          continue;
        }
      } catch {
        // Fall through to directory inspection
      }
    }

    const numMatch = slug.match(/ausgabe-(\d+)/i);
    const issueNumber = numMatch ? Number(numMatch[1]) : 0;
    const availableLangs = LANGUAGES.filter((l) =>
      fs.existsSync(path.join(issueDir, `thailand-aktuell-${l.code}.html`))
    ).map((l) => l.code);

    if (availableLangs.length > 0) {
      results.push({
        issueNumber,
        slug,
        dateLine: `Ausgabe Nr. ${issueNumber || slug}`,
        title: `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        leadHeadline: `THAILAND AKTUELL — Ausgabe Nr. ${issueNumber || slug}`,
        photoCount: 0,
        languages: availableLangs,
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
    // Remove stale photo_* files inside THIS issue's img folder if removed in root /img/
    for (const existing of fs.readdirSync(issueImgDir, { withFileTypes: true })) {
      if (existing.isFile() && existing.name.startsWith('photo_') && !copiedFiles.has(existing.name)) {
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

  // Write all 7 standalone HTML editions inside ausgaben/ausgabe-N/
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, staticImages, videoUrl);
    fs.writeFileSync(path.join(issueDir, `thailand-aktuell-${lang.code}.html`), html, 'utf8');
  }

  const deLead = EDITIONS.de.rubrics[0]?.articles[0]?.headline ?? EDITIONS.de.metaTitle;
  const meta: ArchivedIssueMeta = {
    issueNumber,
    slug,
    dateLine,
    title: EDITIONS.de.metaTitle,
    leadHeadline: deLead,
    photoCount: Object.values(staticImages).filter(Boolean).length,
    languages: LANGUAGES.map((l) => l.code),
  };

  fs.writeFileSync(path.join(issueDir, 'issue-meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(issueDir, 'index.html'), buildIssueRedirectHtml(meta), 'utf8');

  // Rebuild ausgaben/index.html (direct redirect to newest German edition) and ausgaben/archiv.html (full archive)
  const archivedIssues = listArchivedIssues(rootDir);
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
