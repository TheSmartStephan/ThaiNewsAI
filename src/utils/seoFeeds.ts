import { getIssueIsoDate, type PublishedIssueEntry } from '../data/archiveCatalog';
import {
  CURRENT_ISSUE_SLUG,
  SITE_BASE_URL,
  resolvePublicHttpsUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type NewspaperEdition } from '../data/types';
import { CURRENT_ISSUE_ISO_DATE, getArticleSeo } from './articleSeo';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function isoDateToRfc2822(isoDate: string): string {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return new Date().toUTCString();
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 6, 0, 0));
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString();
}

/**
 * Generates `robots.txt` for GitHub Pages (`https://trindo.de/robots.txt`).
 */
export function buildRobotsTxt(siteBaseUrl: string = SITE_BASE_URL): string {
  const base = siteBaseUrl.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

/**
 * Generates a valid multilingual XML Sitemap (`sitemap.xml`) covering the front redirect,
 * archive overview, all archived issues across all 7 languages with `xhtml:link hreflang`
 * alternates, and all 7 RSS feeds.
 */
export function buildSitemapXml(
  archivedIssues: PublishedIssueEntry[],
  siteBaseUrl: string = SITE_BASE_URL
): string {
  const base = siteBaseUrl.replace(/\/+$/, '');
  const latestIso = (archivedIssues[0] && getIssueIsoDate(archivedIssues[0])) || CURRENT_ISSUE_ISO_DATE;

  const urlBlocks: string[] = [];

  // Root entry & Archive overview
  urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/archiv.html`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`);

  // Every archived issue × every available language edition with full hreflang alternates
  archivedIssues.forEach((issue, idx) => {
    const isoDate = getIssueIsoDate(issue) || latestIso;
    const isLatest = idx === 0;
    const priority = isLatest ? '0.9' : '0.6';
    const changefreq = isLatest ? 'daily' : 'monthly';
    const availLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));

    const alternates = [
      ...availLangs.map((alt) => {
        const altHref = resolvePublicHttpsUrl(`thailand-aktuell-${alt.code}.html`, issue.slug, base);
        return `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.htmlLang)}" href="${escapeXml(altHref)}" />`;
      }),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
        resolvePublicHttpsUrl('thailand-aktuell-de.html', issue.slug, base)
      )}" />`,
    ].join('\n');

    for (const lang of availLangs) {
      const loc = resolvePublicHttpsUrl(`thailand-aktuell-${lang.code}.html`, issue.slug, base);
      urlBlocks.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(isoDate)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`);
    }
  });

  // RSS feeds per language
  for (const lang of LANGUAGES) {
    urlBlocks.push(`  <url>
    <loc>${escapeXml(`${base}/feed-${lang.code}.xml`)}</loc>
    <lastmod>${escapeXml(latestIso)}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.5</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>
`;
}

/**
 * Generates a valid RSS 2.0 + Atom-self feed (`feed-<lang>.xml`) for a language edition
 * containing all 40 articles of the current issue with HTTPS deep links (`#article-<id>`).
 */
export function buildRssFeedXml(
  edition: NewspaperEdition,
  options: {
    issueSlug?: string;
    isoDate?: string;
    siteBaseUrl?: string;
  } = {}
): string {
  const base = (options.siteBaseUrl ?? SITE_BASE_URL).replace(/\/+$/, '');
  const issueSlug = options.issueSlug ?? CURRENT_ISSUE_SLUG;
  const isoDate = options.isoDate ?? CURRENT_ISSUE_ISO_DATE;
  const pubDate = isoDateToRfc2822(isoDate);
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang);
  const htmlLang = langMeta?.htmlLang ?? edition.lang;
  const editionUrl = resolvePublicHttpsUrl(`thailand-aktuell-${edition.lang}.html`, issueSlug, base);
  const feedUrl = `${base}/feed-${edition.lang}.xml`;

  const items: string[] = [];
  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      const seo = getArticleSeo(article, rubric.title, edition.lang);
      const itemLink = `${editionUrl}#${seo.anchorId}`;
      const description = article.subheadline
        ? `${article.subheadline} — ${article.paragraphs[0] ?? ''}`.trim()
        : seo.metaDescription;

      items.push(`    <item>
      <title>${escapeXml(article.headline)}</title>
      <link>${escapeXml(itemLink)}</link>
      <guid isPermaLink="true">${escapeXml(itemLink)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(rubric.title)}</category>
      <description>${escapeXml(description)}</description>
    </item>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(edition.metaTitle)}</title>
    <link>${escapeXml(editionUrl)}</link>
    <description>${escapeXml(edition.metaDescription)}</description>
    <language>${escapeXml(htmlLang)}</language>
    <lastBuildDate>${escapeXml(pubDate)}</lastBuildDate>
    <managingEditor>stephan@trindo.de (Stephan Schmidt)</managingEditor>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
}
