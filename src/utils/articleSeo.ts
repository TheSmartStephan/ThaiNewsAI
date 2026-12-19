import {
  CURRENT_ISSUE_NUMBER,
  CURRENT_ISSUE_SLUG,
  SITE_BASE_URL,
  STATIC_CARTOON_IMAGE_PATH,
  resolvePublicHttpsUrl,
} from '../data/sharedMedia';
import {
  LANGUAGES,
  type ArticleData,
  type LangCode,
  type MediaSlotId,
  type NewspaperEdition,
} from '../data/types';

export const CURRENT_ISSUE_ISO_DATE = '2026-12-19';

export const OG_LOCALES: Record<LangCode, string> = {
  de: 'de_DE',
  th: 'th_TH',
  en: 'en_US',
  ru: 'ru_RU',
  zh: 'zh_CN',
  fr: 'fr_FR',
  es: 'es_ES',
};

function cleanText(input: string): string {
  return input.replace(/\s+/g, ' ').trim();
}

/**
 * Truncates text cleanly without cutting mid-word (space-delimited scripts)
 * or leaving dangling trailing punctuation.
 */
function truncateCleanly(text: string, maxLen: number, isCjkOrThai: boolean): string {
  const cleaned = cleanText(text);
  if (cleaned.length <= maxLen) return cleaned;

  const slice = cleaned.slice(0, maxLen - 1);
  if (isCjkOrThai) {
    return `${slice.replace(/[，、。；：,\s\-–—]+$/u, '')}…`;
  }

  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLen * 0.55) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-–—\s]+$/u, '')}…`;
}

export interface ArticleSeoMetadata {
  metaTitle: string;
  metaDescription: string;
  anchorId: string;
}

/**
 * Produces a concise, search-engine-friendly meta title for an individual article.
 * Respects an explicit `article.metaTitle` override if present.
 */
export function buildArticleMetaTitle(article: ArticleData, lang: LangCode): string {
  if (article.metaTitle && cleanText(article.metaTitle).length > 0) {
    return cleanText(article.metaTitle);
  }
  const isCompactScript = lang === 'zh' || lang === 'th';
  const maxLen = lang === 'zh' ? 38 : lang === 'th' ? 68 : 65;
  return truncateCleanly(article.headline, maxLen, isCompactScript);
}

/**
 * Produces a standalone, search-engine-friendly meta description (~130-160 chars
 * for space-delimited scripts; proportionally concise for Chinese/Thai).
 * Respects an explicit `article.metaDescription` override if present.
 */
export function buildArticleMetaDescription(
  article: ArticleData,
  rubricTitle: string,
  lang: LangCode
): string {
  if (article.metaDescription && cleanText(article.metaDescription).length > 0) {
    return cleanText(article.metaDescription);
  }

  const isCompactScript = lang === 'zh' || lang === 'th';
  const maxLen = lang === 'zh' ? 95 : 160;
  const minPreferred = lang === 'zh' ? 45 : 115;

  const sub = article.subheadline ? cleanText(article.subheadline) : '';
  const firstPara = cleanText(article.paragraphs[0] ?? '');
  const location = cleanText(article.location);

  let candidate = '';
  if (sub && sub.length >= minPreferred && sub.length <= maxLen) {
    candidate = sub;
  } else if (sub && firstPara) {
    const sep = /[.!?。！？]$/.test(sub) ? ' ' : ' — ';
    candidate = `${sub}${sep}${firstPara}`;
  } else if (firstPara) {
    const hasLoc = location && firstPara.toLowerCase().includes(location.toLowerCase());
    candidate = hasLoc || !location ? firstPara : `${location}: ${firstPara}`;
  } else {
    candidate = `${rubricTitle}: ${cleanText(article.headline)}`;
  }

  return truncateCleanly(candidate, maxLen, isCompactScript);
}

export function getArticleSeo(
  article: ArticleData,
  rubricTitle: string,
  lang: LangCode
): ArticleSeoMetadata {
  return {
    metaTitle: buildArticleMetaTitle(article, lang),
    metaDescription: buildArticleMetaDescription(article, rubricTitle, lang),
    anchorId: `article-${article.id}`,
  };
}

export interface EditionJsonLdOptions {
  issueNumber?: number;
  issueSlug?: string;
  siteBaseUrl?: string;
  datePublished?: string;
  pageUrl?: string;
  leadImageFallback?: string;
}

/**
 * Builds a complete Schema.org JSON-LD graph containing the Publisher,
 * PublicationIssue/CollectionPage, and an ItemList of all NewsArticle entries
 * with per-article meta titles, descriptions, sections, locations, and HTTPS image URLs.
 */
export function buildEditionJsonLd(
  edition: NewspaperEdition,
  sharedImages: Partial<Record<MediaSlotId, string>> = {},
  options: EditionJsonLdOptions = {}
): Record<string, unknown> {
  const langMeta = LANGUAGES.find((l) => l.code === edition.lang) ?? LANGUAGES[0];
  const issueNumber = options.issueNumber ?? CURRENT_ISSUE_NUMBER;
  const issueSlug = options.issueSlug ?? CURRENT_ISSUE_SLUG;
  const siteBaseUrl = options.siteBaseUrl ?? SITE_BASE_URL;
  const datePublished = options.datePublished ?? CURRENT_ISSUE_ISO_DATE;
  const pageUrl = resolvePublicHttpsUrl(
    options.pageUrl ?? `thailand-aktuell-${edition.lang}.html`,
    issueSlug,
    siteBaseUrl
  );
  const rawLeadImage =
    sharedImages.photo_nat_cremation ||
    Object.values(sharedImages).find((v) => Boolean(v && v.trim())) ||
    options.leadImageFallback ||
    STATIC_CARTOON_IMAGE_PATH;
  const leadImage = resolvePublicHttpsUrl(rawLeadImage, issueSlug, siteBaseUrl);

  const publisherRef = {
    '@type': 'NewsMediaOrganization',
    '@id': `${siteBaseUrl}/#publisher`,
    name: edition.ui.mastheadTitle,
    url: siteBaseUrl,
    email: 'stephan@trindo.de',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Liebigstraße 29',
      postalCode: '30163',
      addressLocality: 'Hannover',
      addressCountry: 'DE',
    },
  };

  const articleNodes: Array<Record<string, unknown>> = [];
  let position = 1;

  for (const rubric of edition.rubrics) {
    for (const article of rubric.articles) {
      const seo = getArticleSeo(article, rubric.title, edition.lang);
      const rawImageUrl = article.photoSlotId ? sharedImages[article.photoSlotId]?.trim() : undefined;
      const imageUrl = rawImageUrl ? resolvePublicHttpsUrl(rawImageUrl, issueSlug, siteBaseUrl) : undefined;

      const articleNode: Record<string, unknown> = {
        '@type': 'NewsArticle',
        '@id': `${pageUrl}#${seo.anchorId}`,
        url: `${pageUrl}#${seo.anchorId}`,
        headline: seo.metaTitle,
        description: seo.metaDescription,
        articleSection: rubric.title,
        inLanguage: langMeta.htmlLang,
        datePublished,
        dateModified: datePublished,
        author: {
          '@type': 'Organization',
          name: article.byline,
        },
        editor: {
          '@type': 'Person',
          name: 'Stephan Schmidt',
        },
        publisher: {
          '@id': `${siteBaseUrl}/#publisher`,
        },
        contentLocation: {
          '@type': 'Place',
          name: article.location,
        },
        isAccessibleForFree: true,
      };

      if (cleanText(article.headline) !== seo.metaTitle) {
        articleNode.alternativeHeadline = cleanText(article.headline);
      }
      if (imageUrl) {
        articleNode.image = imageUrl;
      }

      articleNodes.push({
        '@type': 'ListItem',
        position,
        item: articleNode,
      });
      position += 1;
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      publisherRef,
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#edition`,
        url: pageUrl,
        name: edition.metaTitle,
        description: edition.metaDescription,
        inLanguage: langMeta.htmlLang,
        datePublished,
        image: leadImage,
        publisher: {
          '@id': `${siteBaseUrl}/#publisher`,
        },
        isPartOf: {
          '@type': 'PublicationIssue',
          issueNumber: String(issueNumber),
          datePublished,
          name: edition.ui.issueLine,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: articleNodes.length,
          itemListElement: articleNodes,
        },
      },
    ],
  };
}

/**
 * Escapes `<` so embedded JSON-LD inside `<script type="application/ld+json">`
 * can never prematurely terminate the script element.
 */
export function serializeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
