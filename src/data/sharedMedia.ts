import { LANGUAGES, type LangCode, type MediaSlotId } from './types';

export interface SharedMediaState {
  images: Partial<Record<MediaSlotId, string>>;
  videoUrl: string;
}

export interface IssueArchiveLink {
  issueNumber: number;
  slug: string;
  dateLine: string;
  title: string;
}

export const SITE_BASE_URL = 'https://trindo.de';

/** Static editorial cartoon served from /img/cartoon.jpg (synced by scripts/generate-static.ts) */
export const CARTOON_IMAGE_PATH = '/img/cartoon.jpg';
export const STATIC_CARTOON_IMAGE_PATH = 'img/cartoon.jpg';

/** Current issue archive metadata — each new issue is stored in its own folder without overwriting older ones */
export const CURRENT_ISSUE_NUMBER = 10;
export const CURRENT_ISSUE_DATE_LABEL = 'Dienstag, 22. Dezember 2026';
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const ISSUES_ARCHIVE_DIR = 'ausgaben';

/**
 * Normalizes public web URLs to HTTPS while preserving relative/root-relative paths (`img/...`, `/img/...`)
 * and inline data URIs. Prevents mixed-content warnings on HTTPS hosts such as https://trindo.de.
 */
export function upgradeToHttpsUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^http:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  return trimmed;
}

/**
 * Resolves a canonical absolute HTTPS URL on `SITE_BASE_URL` for SEO metadata (`canonical`, `og:url`, `og:image`, `hreflang`).
 */
export function resolvePublicHttpsUrl(
  relativeOrAbsolute: string,
  issueSlug?: string,
  baseUrl: string = SITE_BASE_URL
): string {
  const trimmed = relativeOrAbsolute.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return upgradeToHttpsUrl(trimmed);
  }
  const cleanBase = upgradeToHttpsUrl(baseUrl).replace(/\/+$/, '');
  const cleanRel = trimmed.replace(/^\.?\//, '');
  if (issueSlug) {
    const cleanSlug = issueSlug.replace(/^\/+|\/+$/g, '');
    return `${cleanBase}/${cleanSlug}/${cleanRel}`;
  }
  return `${cleanBase}/${cleanRel}`;
}

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue10_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue10_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 10 · 22. Dezember 2026).
 * Im Redaktionsmodus sichtbar, bis in der deutschen Hauptausgabe ein echtes Foto hinterlegt wird;
 * in der Live-Version werden alle nicht belegten Platzhalter und Prompts vollständig entfernt.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot inside a bright modern Thai district government service hall in Bangkok, a smiling Thai citizen scanning a digital ID smartphone screen at a sleek counter while a clerk nods approvingly, old stacks of paper folders pushed neatly aside in soft background blur, natural window light, crisp documentary 35mm photography, realistic proportions, no text overlays, no watermarks',
  photo_nat_tourism_fee:
    'Documentary coastal news photograph of a Royal Thai Marine Police patrol vessel moored near limestone islets off Krabi in calm morning Andaman light, rescue personnel organizing blankets and bottled water on a sunlit pier, authentic Southeast Asian photojournalism, natural daylight, 35mm lens, no text, no watermarks',
  photo_bkk_rattanakosin:
    'Editorial architectural photograph of a Bangkok BTS Skytrain gliding along an elevated concrete viaduct above Sukhumvit Road under crisp clear winter blue sky, gleaming downtown towers and tropical trees framing the tracks, morning golden sunlight, sharp photojournalistic realism, 35mm lens, no text, no watermarks',
  photo_bkk_ferry:
    'Documentary photojournalism wide shot along Bangkok Chao Phraya River embankment during seasonal high tide, swollen river water lapping high against concrete floodwall sandbags beside historic riverside piers and temple spires in the distance, clear morning light, authentic press photography, no text, no watermarks',
  photo_pty_tomorrowland:
    'Editorial news photograph of the exterior of a modern Thai provincial courthouse in Chon Buri with palm trees and manicured steps under a bright clear winter sky, dignified architectural perspective, crisp natural morning sunlight, documentary photojournalism, 35mm lens, no text, no watermarks',
  photo_samui_pier:
    'Dramatic coastal photojournalism shot of strong white-capped two-to-three-meter Gulf of Thailand monsoon waves rolling toward a Koh Samui ferry pier under moody silver-blue clouds, fishing boats safely moored in sheltered harbor water, swaying coconut palms in stiff breeze, realistic 35mm press photography, no text, no watermarks',
  photo_chang_bay:
    'Editorial travel news photograph of White Sand Beach on Koh Chang in crisp sunny late-December weather, turquoise calm bay water, lush jungle-covered hills rising behind wooden beach cabanas, relaxed holiday travelers strolling along clean sand in gentle morning light, realistic 35mm documentary photography, no text, no watermarks',
  photo_phuket_traffic:
    'Editorial documentary wide shot of Phuket Provincial Hall colonial-modern administrative building framed by tropical greenery and neat walkways under bright tropical sky, calm civic atmosphere, natural daylight, sharp 35mm news photojournalism, no text, no watermarks',
  photo_cm_doitung:
    'Vibrant editorial street photograph of Chiang Mai historic Chang Moi Road in crisp cool morning light, traditional woven rattan craft shops beside stylish independent specialty coffee shophouses, vintage timber facades, warm winter sunbeams, authentic documentary 35mm photography, no text, no watermarks',
  photo_isaan_expo:
    'Atmospheric documentary news photograph of a misty early winter morning in Isaan northeast Thailand, golden sunrise over rice fields and a quiet rural town market in Nakhon Ratchasima where locals wear light knit sweaters and warm jackets sipping hot soy milk, crisp cool blue sky, authentic 35mm press photography, no text, no watermarks',
};

export const ALL_MEDIA_SLOT_IDS: MediaSlotId[] = Object.keys(NANO_BANANA_PROMPTS) as MediaSlotId[];

export function isValidMediaSlotId(value: string): value is MediaSlotId {
  return ALL_MEDIA_SLOT_IDS.includes(value as MediaSlotId);
}

export function isSafeImageSource(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('img/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const LOCAL_VIDEO_BASENAME = 'video_ueberregional';

export function isLocalImgVideoPath(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes('..')) return false;
  return /^\/?img\/video_ueberregional\.(mp4|webm|ogg|mov)$/i.test(trimmed);
}

export function normalizeEmbedVideoUrl(raw: string): { kind: 'iframe' | 'video'; src: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Confined local video uploaded to /img/ (same-origin, zero third-party requests)
  if (isLocalImgVideoPath(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    // YouTube watch or short link
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,}$/.test(v)) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${v}` };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com${parsed.pathname}` };
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
      }
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{6,}$/.test(id)) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
      }
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: 'video', src: upgradeToHttpsUrl(parsed.toString()) };
    }
    return null;
  } catch {
    return null;
  }
}

export function loadSharedMedia(storage?: Pick<Storage, 'getItem'>): SharedMediaState {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const empty: SharedMediaState = { images: {}, videoUrl: '' };
  if (!store) return empty;
  try {
    const rawImages = store.getItem(SHARED_MEDIA_STORAGE_KEY);
    const parsedImages = rawImages ? (JSON.parse(rawImages) as Record<string, string>) : {};
    const safeImages: Partial<Record<MediaSlotId, string>> = {};
    for (const [k, v] of Object.entries(parsedImages)) {
      if (typeof v === 'string' && isSafeImageSource(v)) {
        safeImages[k as MediaSlotId] = v;
      }
    }
    const rawVideo = store.getItem(SHARED_VIDEO_STORAGE_KEY) ?? '';
    return {
      images: safeImages,
      videoUrl: normalizeEmbedVideoUrl(rawVideo) ? rawVideo : '',
    };
  } catch {
    return empty;
  }
}

export function saveSharedImage(
  slotId: MediaSlotId,
  imageSrc: string | null,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): Partial<Record<MediaSlotId, string>> {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const current = loadSharedMedia(store);
  const nextImages = { ...current.images };
  if (!imageSrc) {
    delete nextImages[slotId];
  } else if (isSafeImageSource(imageSrc)) {
    nextImages[slotId] = imageSrc.trim();
  }
  if (store) {
    try {
      store.setItem(SHARED_MEDIA_STORAGE_KEY, JSON.stringify(nextImages));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return nextImages;
}

export function saveSharedVideo(
  videoUrl: string | null,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): string {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const clean = (videoUrl ?? '').trim();
  const valid = clean && normalizeEmbedVideoUrl(clean) ? clean : '';
  if (store) {
    try {
      store.setItem(SHARED_VIDEO_STORAGE_KEY, valid);
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return valid;
}

export function getEditionFilename(lang: LangCode): string {
  const meta = LANGUAGES.find((l) => l.code === lang);
  return meta ? meta.href.replace(/^\//, '') : 'de.html';
}
