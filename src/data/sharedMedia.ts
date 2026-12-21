import type { MediaSlotId } from './types';

/**
 * Zentrale Medien-Konfiguration für THAILAND AKTUELL.
 *
 * EINMALIGE BILDEINBINDUNG FÜR ALLE 7 SPRACHAUSGABEN:
 * Tragen Sie hier (oder über die Schaltfläche "Foto einfügen" in der deutschen Ausgabe)
 * den Bildpfad oder die Bild-URL ein. Sobald ein Bild gesetzt ist, verschwindet der
 * Nano-Banana-3-Prompt automatisch und das Foto erscheint in allen 7 Sprachausgaben
 * (de.html, th.html, en.html, ru.html, zh.html, fr.html, es.html).
 */
export const DEFAULT_SHARED_MEDIA: Partial<Record<MediaSlotId, string>> = {
  // Beispiel: photo_nat_cremation: 'img/photo_nat_cremation.jpg',
};

export const DEFAULT_SHARED_VIDEO_URL = '';

export const CARTOON_IMAGE_PATH = '/img/cartoon.jpg';
export const STATIC_CARTOON_IMAGE_PATH = 'img/cartoon.jpg';

export const CURRENT_ISSUE_NUMBER = 9;
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const CURRENT_ISSUE_DATE_LABEL = 'Montag, 21. Dezember 2026';
export const ISSUES_ARCHIVE_DIR = 'ausgaben';
export const SITE_BASE_URL = 'https://trindo.de';

/**
 * Upgrades insecure external `http://` URLs to `https://` while keeping
 * relative asset paths (`img/...`, `/img/...`) and `data:image/...` URIs untouched.
 */
export function upgradeToHttpsUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^http:\/\//i.test(trimmed)) {
    return `https://${trimmed.slice(7)}`;
  }
  return trimmed;
}

/**
 * Resolves a page or media path into an absolute `https://trindo.de/...` URL
 * for canonical links, OpenGraph/Twitter image metadata, hreflang, and JSON-LD.
 */
export function resolvePublicHttpsUrl(
  rawPath: string,
  issueSlug?: string,
  baseUrl: string = SITE_BASE_URL
): string {
  const trimmed = upgradeToHttpsUrl(rawPath);
  if (!trimmed) return baseUrl;
  if (/^https:\/\//i.test(trimmed)) return trimmed;
  if (/^data:/i.test(trimmed)) return trimmed;

  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanRel = trimmed.replace(/^\.?\//, '');
  if (issueSlug && !cleanRel.startsWith(`${issueSlug}/`)) {
    return `${cleanBase}/${encodeURIComponent(issueSlug)}/${cleanRel}`;
  }
  return `${cleanBase}/${cleanRel}`;
}

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue9_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue9_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 9 · 21. Dezember 2026).
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Respectful editorial photojournalism wide shot outside King Chulalongkorn Memorial Hospital and a traditional Bangkok temple hall adorned with white floral wreaths as Thai citizens and dignitaries arrive in somber attire to pay tribute to former Prime Minister General Chavalit Yongchaiyudh, soft morning sunlight, authentic 35mm newspaper documentary photography.',
  photo_nat_tourism_fee:
    'Editorial photojournalism shot inside Bangkok Suvarnabhumi International Airport arrivals hall showing international passengers smoothly passing through sleek modern automated biometric passport e-gates with soft green LED indicators while Thai immigration officers oversee orderly queues, crisp 35mm documentary photography.',
  photo_bkk_rattanakosin:
    'Wide-angle editorial photojournalism view of a Bangkok elevated expressway toll plaza with raised green barriers allowing holiday traffic to flow smoothly alongside an elevated BTS Skytrain crossing the sunlit December skyline, clear crisp morning air, 35mm authentic newspaper photography.',
  photo_bkk_ferry:
    'Documentary editorial photograph inside a secure customs inspection room at Suvarnabhumi International Airport showing uniformed Thai customs and immigration officers examining neat bundles of foreign banknotes laid beside opened rolling suitcases on a stainless inspection table, 50mm broadsheet photojournalism.',
  photo_pty_tomorrowland:
    'Wide editorial photojournalism shot along Pattaya Second Road and Soi 6 entrance in bright late-afternoon sunlight as municipal city officials in smart uniforms inspect pedestrian footpath boundaries and street-front markers alongside palm trees and busy holiday shoppers, crisp 35mm documentary photography.',
  photo_samui_pier:
    'Dramatic editorial photojournalism wide shot along the Koh Samui coastline under a brisk northeast monsoon sky, whitecapped two-to-three-meter waves rolling toward the shore while colorful wooden fishing boats and small longtail craft rest moored safely inside a sheltered pier harbor, 35mm documentary photography.',
  photo_chang_bay:
    'Vibrant editorial photojournalism wide shot of festive holiday runners jogging along the sunlit white sand of Koh Chang beach bordered by swaying coconut palms and crystal-clear turquoise Gulf water under a crisp blue December sky, authentic 35mm newspaper photography.',
  photo_phuket_traffic:
    'Wide editorial photojournalism shot of a busy palm-lined arrival concourse outside Phuket International Airport as cheerful December vacationers wheel luggage toward airport shuttles and taxis beneath clear blue Andaman skies, crisp 35mm travel reportage.',
  photo_cm_doitung:
    'Atmospheric editorial photojournalism wide shot of Northern Thai community forest rangers and village volunteers in Chiang Mai checking firebreak trails and digital hotspot tablets along a misty emerald mountain ridge at dawn, cool crisp December morning light, 35mm documentary lens.',
  photo_isaan_expo:
    'Evocative editorial photojournalism wide shot across the golden rice plains of Northeast Thailand Isaan during a crisp 14-degree cold snap at sunrise, local villagers in knitted jackets and traditional pha khao ma scarves warming up by a roadside morning market as brisk wind sways tall palms, 35mm broadsheet photography.',
};

export interface SharedMediaState {
  images: Partial<Record<MediaSlotId, string>>;
  videoUrl: string;
}

export function loadSharedMedia(storage?: Pick<Storage, 'getItem'>): SharedMediaState {
  const images: Partial<Record<MediaSlotId, string>> = { ...DEFAULT_SHARED_MEDIA };
  let videoUrl = DEFAULT_SHARED_VIDEO_URL;

  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) {
    return { images, videoUrl };
  }

  try {
    const rawImages = store.getItem(SHARED_MEDIA_STORAGE_KEY);
    if (rawImages) {
      const parsed = JSON.parse(rawImages) as Record<string, unknown>;
      for (const [key, val] of Object.entries(parsed)) {
        if (typeof val === 'string' && val.trim().length > 0) {
          images[key as MediaSlotId] = upgradeToHttpsUrl(val);
        }
      }
    }
    const rawVideo = store.getItem(SHARED_VIDEO_STORAGE_KEY);
    if (rawVideo && rawVideo.trim().length > 0) {
      videoUrl = upgradeToHttpsUrl(rawVideo);
    }
  } catch {
    // Ignore corrupted storage entries and fall back to defaults
  }

  return { images, videoUrl };
}

export function saveSharedImage(
  slotId: MediaSlotId,
  imageUrl: string | null,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): Partial<Record<MediaSlotId, string>> {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const current = loadSharedMedia(store).images;
  const next: Partial<Record<MediaSlotId, string>> = { ...current };

  if (imageUrl && imageUrl.trim().length > 0) {
    next[slotId] = upgradeToHttpsUrl(imageUrl);
  } else {
    delete next[slotId];
  }

  if (store) {
    try {
      store.setItem(SHARED_MEDIA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Handle storage quota exceeded gracefully
    }
  }
  return next;
}

export function saveSharedVideo(
  videoUrl: string | null,
  storage?: Pick<Storage, 'setItem' | 'removeItem'>
): string {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const cleaned = videoUrl ? upgradeToHttpsUrl(videoUrl) : '';

  if (store) {
    try {
      if (cleaned) {
        store.setItem(SHARED_VIDEO_STORAGE_KEY, cleaned);
      } else {
        store.removeItem(SHARED_VIDEO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage error
    }
  }
  return cleaned;
}

export const LOCAL_VIDEO_BASENAME = 'video_ueberregional';

export function isLocalImgVideoPath(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes('..')) return false;
  return /^(?:\/|\.?\/)?img\/[a-zA-Z0-9._-]+\.(mp4|webm|ogg|mov)$/i.test(trimmed);
}

/**
 * Converts standard YouTube, Vimeo, direct video URLs, or confined local `/img/` video files
 * into safe embed descriptors. Blocks javascript:, data:, path traversal, and unsafe protocols.
 */
export function normalizeEmbedVideoUrl(rawUrl: string): { kind: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (isLocalImgVideoPath(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  // Always upgrade external video/iframe embeds to HTTPS to prevent mixed content
  if (parsed.protocol === 'http:') {
    parsed.protocol = 'https:';
  }

  const host = parsed.hostname.toLowerCase();

  if (host === 'youtu.be') {
    const id = parsed.pathname.replace(/^\//, '').split('/')[0];
    if (id) {
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` };
    }
  }

  if (host.endsWith('youtube.com')) {
    if (parsed.pathname.startsWith('/embed/')) {
      return { kind: 'iframe', src: parsed.toString() };
    }
    const v = parsed.searchParams.get('v');
    if (v) {
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}` };
    }
    if (parsed.pathname.startsWith('/shorts/')) {
      const id = parsed.pathname.split('/')[2];
      if (id) {
        return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` };
      }
    }
  }

  if (host.endsWith('vimeo.com')) {
    const match = parsed.pathname.match(/\/(\d+)/);
    if (match) {
      return { kind: 'iframe', src: `https://player.vimeo.com/video/${match[1]}` };
    }
  }

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'video', src: parsed.toString() };
  }

  return { kind: 'iframe', src: parsed.toString() };
}

/**
 * Validates that an image URL or data URL is safe to render in an <img> element.
 */
export function isSafeImageSource(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (/^(?:\.\/)?img\/[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*$/.test(trimmed) && !trimmed.includes('..')) {
    return true;
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(trimmed)) return true;
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
