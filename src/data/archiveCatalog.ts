import { CURRENT_ISSUE_NUMBER, CURRENT_ISSUE_SLUG } from './sharedMedia';
import type { LangCode } from './types';

export interface LocalizedIssueSummary {
  issueLabel: string;
  dateLine: string;
  leadHeadline: string;
}

export interface PublishedIssueEntry {
  issueNumber: number;
  slug: string;
  dateLine: string;
  title: string;
  leadHeadline: string;
  photoCount: number;
  languages: LangCode[];
  localized?: Partial<Record<LangCode, LocalizedIssueSummary>>;
}

export interface ArchiveSectionLabels {
  navLabel: string;
  heading: string;
  subheading: string;
  currentBadge: string;
  languagesLabel: string;
  allArchiveLink: string;
  issueCountLabel: (count: number) => string;
}

export type ArchiveLinkContext = 'spa' | 'root-static' | 'archive-issue';

export const ARCHIVE_LABELS: Record<LangCode, ArchiveSectionLabels> = {
  de: {
    navLabel: 'Archiv',
    heading: 'Bisher erschienene Ausgaben',
    subheading: 'Alle Ausgaben von THAILAND AKTUELL im Überblick — direkt verlinkt in allen sieben Sprachausgaben',
    currentBadge: 'Aktuelle Ausgabe',
    languagesLabel: 'Sprachausgaben',
    allArchiveLink: 'Vollständiges Archiv öffnen',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'Ausgabe' : 'Ausgaben'}`,
  },
  th: {
    navLabel: 'คลังฉบับย้อนหลัง',
    heading: 'ฉบับที่เผยแพร่แล้วทั้งหมด',
    subheading: 'รวมทุกฉบับของ THAILAND AKTUELL พร้อมลิงก์อ่านตรงครบทั้ง 7 ภาษา',
    currentBadge: 'ฉบับปัจจุบัน',
    languagesLabel: 'ฉบับภาษาต่าง ๆ',
    allArchiveLink: 'เปิดคลังฉบับทั้งหมด',
    issueCountLabel: (count) => `${count} ฉบับ`,
  },
  en: {
    navLabel: 'Archive',
    heading: 'Previously Published Issues',
    subheading: 'Browse all archived issues of THAILAND AKTUELL — directly linked across all seven language editions',
    currentBadge: 'Current Issue',
    languagesLabel: 'Language Editions',
    allArchiveLink: 'Open Full Archive',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'Issue' : 'Issues'}`,
  },
  ru: {
    navLabel: 'Архив',
    heading: 'Вышедшие выпуски',
    subheading: 'Все опубликованные выпуски THAILAND AKTUELL — прямые ссылки на все семь языковых версий',
    currentBadge: 'Текущий выпуск',
    languagesLabel: 'Языковые версии',
    allArchiveLink: 'Открыть полный архив',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'выпуск' : count < 5 ? 'выпуска' : 'выпусков'}`,
  },
  zh: {
    navLabel: '往期存档',
    heading: '已发行各期报纸',
    subheading: '浏览《THAILAND AKTUELL》历期存档 — 直达全部七种语言版本',
    currentBadge: '当前期',
    languagesLabel: '各语言版本',
    allArchiveLink: '查看完整存档',
    issueCountLabel: (count) => `共 ${count} 期`,
  },
  fr: {
    navLabel: 'Archives',
    heading: 'Éditions publiées',
    subheading: 'Toutes les éditions archivées de THAILAND AKTUELL — liens directs vers les sept versions linguistiques',
    currentBadge: 'Édition actuelle',
    languagesLabel: 'Versions linguistiques',
    allArchiveLink: 'Ouvrir les archives complètes',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'édition' : 'éditions'}`,
  },
  es: {
    navLabel: 'Archivo',
    heading: 'Ediciones publicadas',
    subheading: 'Todas las ediciones archivadas de THAILAND AKTUELL — enlazadas directamente en los siete idiomas',
    currentBadge: 'Edición actual',
    languagesLabel: 'Ediciones por idioma',
    allArchiveLink: 'Abrir archivo completo',
    issueCountLabel: (count) => `${count} ${count === 1 ? 'edición' : 'ediciones'}`,
  },
};

/**
 * Fallback catalog used in the browser SPA and client-side HTML/ZIP export when disk scanning
 * is not available. Server-side static generation and `/api/archive` dynamically scan `/ausgaben/`.
 */
export const PUBLISHED_ISSUES_FALLBACK: PublishedIssueEntry[] = [
  {
    issueNumber: 7,
    slug: 'ausgabe-7',
    dateLine: 'Samstag, 19. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 7 · Samstag, 19. Dezember 2026',
    leadHeadline: 'Sanam Luang öffnet morgen das Königliche Krematorium – Kältefront drückt Temperaturen um sechs Grad',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 7',
        dateLine: 'Samstag, 19. Dezember 2026',
        leadHeadline: 'Sanam Luang öffnet morgen das Königliche Krematorium – Kältefront drückt Temperaturen um sechs Grad',
      },
      th: {
        issueLabel: 'ฉบับที่ 7',
        dateLine: 'วันเสาร์ที่ 19 ธันวาคม 2569',
        leadHeadline: 'ท้องสนามหลวงพร้อมเปิดให้ประชาชนเข้าชมพระเมรุมาศพรุ่งนี้ – มวลอากาศเย็นจ่อกดอุณหภูมิลดฮวบ 6 องศา',
      },
      en: {
        issueLabel: 'Issue No. 7',
        dateLine: 'Saturday, 19 December 2026',
        leadHeadline: 'Sanam Luang Opens Royal Crematorium Tomorrow as Cold Front Prepares Six-Degree Plunge',
      },
      ru: {
        issueLabel: 'Выпуск № 7',
        dateLine: 'Суббота, 19 декабря 2026 г.',
        leadHeadline: 'Королевский крематорий на Санам Луанг откроется завтра — на Таиланд надвигается похолодание на шесть градусов',
      },
      zh: {
        issueLabel: '第 7 期',
        dateLine: '2026年12月19日 星期六',
        leadHeadline: '王家田皇家火化亭明日向公众开放，强冷空气南下泰国北部降温可达六摄氏度',
      },
      fr: {
        issueLabel: 'Édition n° 7',
        dateLine: 'Samedi 19 décembre 2026',
        leadHeadline: 'Le crématorium royal de Sanam Luang ouvre demain au public alors qu’un front froid annonce une chute de six degrés',
      },
      es: {
        issueLabel: 'Edición n.º 7',
        dateLine: 'Sábado, 19 de diciembre de 2026',
        leadHeadline: 'Sanam Luang abre mañana el crematorio real mientras un frente frío prepara un desplome de seis grados',
      },
    },
  },
  {
    issueNumber: 6,
    slug: 'ausgabe-6',
    dateLine: 'Donnerstag, 17. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 6 · Donnerstag, 17. Dezember 2026',
    leadHeadline: 'Königliche Reliquien kehren in den Großen Palast zurück – Krematorium öffnet ab 20. Dezember',
    photoCount: 0,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 6',
        dateLine: 'Donnerstag, 17. Dezember 2026',
        leadHeadline: 'Königliche Reliquien kehren in den Großen Palast zurück – Krematorium öffnet ab 20. Dezember',
      },
      th: {
        issueLabel: 'ฉบับที่ 6',
        dateLine: 'วันพฤหัสบดีที่ 17 ธันวาคม 2569',
        leadHeadline: 'อัญเชิญพระบรมอัฐิและพระบรมราชสรีรางคารกลับสู่พระบรมมหาราชวัง – เปิดให้เข้าชมพระเมรุมาศตั้งแต่ 20 ธันวาคม',
      },
      en: {
        issueLabel: 'Issue No. 6',
        dateLine: 'Thursday, 17 December 2026',
        leadHeadline: 'Royal Relics Return to the Grand Palace — Royal Crematorium Opens to Public on December 20',
      },
      ru: {
        issueLabel: 'Выпуск № 6',
        dateLine: 'Четверг, 17 декабря 2026 г.',
        leadHeadline: 'Королевские реликвии возвращаются в Большой дворец — крематорий откроется для публики 20 декабря',
      },
      zh: {
        issueLabel: '第 6 期',
        dateLine: '2026年12月17日 星期四',
        leadHeadline: '王室圣骨恭迎回大皇宫，王家田皇家火化亭将于12月20日起向公众开放',
      },
      fr: {
        issueLabel: 'Édition n° 6',
        dateLine: 'Jeudi 17 décembre 2026',
        leadHeadline: 'Les reliques royales regagnent le Grand Palais — le crématorium ouvrira au public dès le 20 décembre',
      },
      es: {
        issueLabel: 'Edición n.º 6',
        dateLine: 'Jueves, 17 de diciembre de 2026',
        leadHeadline: 'Las reliquias reales regresan al Gran Palacio — el crematorio abrirá al público desde el 20 de diciembre',
      },
    },
  },
  {
    issueNumber: 5,
    slug: 'ausgabe-5',
    dateLine: 'Mittwoch, 16. Dezember 2026',
    title: 'THAILAND AKTUELL — Ausgabe Nr. 5 · Mittwoch, 16. Dezember 2026',
    leadHeadline: 'Historischer Abschied am Sanam Luang: Thailand geleitet Königinmutter Sirikit zur letzten Ruhe',
    photoCount: 10,
    languages: ['de', 'th', 'en', 'ru', 'zh', 'fr', 'es'],
    localized: {
      de: {
        issueLabel: 'Ausgabe Nr. 5',
        dateLine: 'Mittwoch, 16. Dezember 2026',
        leadHeadline: 'Historischer Abschied am Sanam Luang: Thailand geleitet Königinmutter Sirikit zur letzten Ruhe',
      },
      th: {
        issueLabel: 'ฉบับที่ 5',
        dateLine: 'วันพุธที่ 16 ธันวาคม 2569',
        leadHeadline: 'ประวัติศาสตร์ ณ ท้องสนามหลวง: พสกนิกรทั่วไทยน้อมส่งเสด็จสมเด็จพระบรมราชชนนีพันปีหลวงสู่สวรรคาลัย',
      },
      en: {
        issueLabel: 'Issue No. 5',
        dateLine: 'Wednesday, 16 December 2026',
        leadHeadline: 'Historic Farewell at Sanam Luang: Thailand Bids Final Tribute to Queen Mother Sirikit',
      },
      ru: {
        issueLabel: 'Выпуск № 5',
        dateLine: 'Среда, 16 декабря 2026 г.',
        leadHeadline: 'Историческое прощание на Санам Луанг: Таиланд провожает в последний путь Королеву-мать Сирикит',
      },
      zh: {
        issueLabel: '第 5 期',
        dateLine: '2026年12月16日 星期三',
        leadHeadline: '皇家田广场历史性送别：泰国全国肃穆悼念诗丽吉王太后陛下',
      },
      fr: {
        issueLabel: 'Édition n° 5',
        dateLine: 'Mercredi 16 décembre 2026',
        leadHeadline: 'Adieu historique à Sanam Luang : la Thaïlande accompagne la Reine Mère Sirikit vers son dernier repos',
      },
      es: {
        issueLabel: 'Edición n.º 5',
        dateLine: 'Miércoles, 16 de diciembre de 2026',
        leadHeadline: 'Histórico adiós en Sanam Luang: Tailandia acompaña a la Reina Madre Sirikit hasta su última morada',
      },
    },
  },
];

export function formatLocalizedIssueNumber(issueNumber: number, lang: LangCode): string {
  switch (lang) {
    case 'th':
      return `ฉบับที่ ${issueNumber}`;
    case 'en':
      return `Issue No. ${issueNumber}`;
    case 'ru':
      return `Выпуск № ${issueNumber}`;
    case 'zh':
      return `第 ${issueNumber} 期`;
    case 'fr':
      return `Édition n° ${issueNumber}`;
    case 'es':
      return `Edición n.º ${issueNumber}`;
    case 'de':
    default:
      return `Ausgabe Nr. ${issueNumber}`;
  }
}

export function getLocalizedIssueSummary(
  issue: PublishedIssueEntry,
  lang: LangCode
): LocalizedIssueSummary {
  const fromIssue = issue.localized?.[lang];
  if (fromIssue) return fromIssue;

  const fallbackMatch = PUBLISHED_ISSUES_FALLBACK.find((f) => f.slug === issue.slug);
  const fromFallback = fallbackMatch?.localized?.[lang];
  if (fromFallback) return fromFallback;

  return {
    issueLabel: formatLocalizedIssueNumber(issue.issueNumber, lang),
    dateLine: issue.dateLine,
    leadHeadline: issue.leadHeadline,
  };
}

/**
 * Resolves the clean link URL to any published issue and language edition,
 * matching the hosting context:
 * - 'archive-issue': inside `ausgaben/ausgabe-N/thailand-aktuell-<lang>.html` (GitHub Pages root = `ausgaben/`)
 * - 'root-static': inside project-root `thailand-aktuell-<lang>.html`
 * - 'spa': inside the live React dev/preview app (`/`, `/en.html`, etc.)
 */
export function resolveIssueHref(
  issueSlug: string,
  targetLang: LangCode,
  context: ArchiveLinkContext,
  currentIssueSlug: string = CURRENT_ISSUE_SLUG
): string {
  const safeSlug = encodeURIComponent(issueSlug);
  const filename = `thailand-aktuell-${targetLang}.html`;

  if (context === 'archive-issue') {
    if (issueSlug === currentIssueSlug) {
      return filename;
    }
    return `../${safeSlug}/${filename}`;
  }

  if (context === 'root-static') {
    if (issueSlug === currentIssueSlug) {
      return filename;
    }
    return `ausgaben/${safeSlug}/${filename}`;
  }

  // SPA context
  if (issueSlug === currentIssueSlug) {
    return `/${targetLang}.html`;
  }
  return `/ausgaben/${safeSlug}/${filename}`;
}

export function resolveArchiveOverviewHref(context: ArchiveLinkContext): string {
  if (context === 'archive-issue') return '../archiv.html';
  if (context === 'root-static') return 'ausgaben/archiv.html';
  return '/ausgaben/archiv.html';
}

export function isCurrentPublishedIssue(
  issue: Pick<PublishedIssueEntry, 'issueNumber' | 'slug'>,
  currentIssueNumber: number = CURRENT_ISSUE_NUMBER
): boolean {
  return issue.issueNumber === currentIssueNumber || issue.slug === CURRENT_ISSUE_SLUG;
}
