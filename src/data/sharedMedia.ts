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

export const CURRENT_ISSUE_NUMBER = 7;
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const CURRENT_ISSUE_DATE_LABEL = 'Samstag, 19. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue7_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue7_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 7 · 19. Dezember 2026).
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of the gleaming golden Royal Crematorium pavilion at Sanam Luang in Bangkok on a crisp Saturday morning ahead of its December 20 public opening, Thai staff and royal guards making final inspections around manicured white marigolds and visitor shade walkways beneath a clear pale blue sky, 35mm documentary lens, authentic broadsheet photography.',
  photo_nat_tourism_fee:
    'Documentary editorial photograph inside a modern high-tech semiconductor and electronics assembly plant in Thailand Eastern Economic Corridor, engineers and technicians in cleanroom coats reviewing circuit board blueprints beside automated machinery, crisp natural industrial lighting, 50mm photojournalism style.',
  photo_bkk_rattanakosin:
    'Wide-angle editorial photojournalism shot of a crowded elevated Bangkok BTS Skytrain platform during peak morning rush hour, Thai commuters wearing light jackets and face masks queuing in neat lines as a sleek white-and-blue train pulls into the station beneath the city skyline, crisp 35mm documentary photography.',
  photo_bkk_ferry:
    'Editorial documentary photograph of Bangkok skyline and Chao Phraya River ferries gliding through a thick pale winter PM2.5 smog haze in mid-December, commuters in light surgical masks waiting at a riverside pier with muted golden sunlight breaking through urban mist, 50mm realistic newspaper photography.',
  photo_pty_tomorrowland:
    'Documentary editorial wide shot of Pattaya Beach Road and festive seaside promenade at golden dusk as municipal crews install New Year lighting and Thai Tourist Police patrol calmly along palm-lined sidewalks filled with international holidaymakers, crisp 35mm newspaper photojournalism.',
  photo_samui_pier:
    'Editorial photojournalism shot of a lively coastal pier and boutique street on Koh Samui during peak December holiday season, Thai Immigration and Tourist Police officers speaking politely with local tour operators beside tropical palms and moored ferries under scattered Gulf clouds, 35mm documentary style.',
  photo_chang_bay:
    'Wide scenic photojournalism view across the turquoise strait between Trat mainland and the lush emerald rainforest mountains of Koh Chang, a white vehicle ferry crossing calm coastal waters while travelers admire the horizon from the upper deck under bright December skies, 35mm editorial travel reportage.',
  photo_phuket_traffic:
    'Editorial documentary street photograph outside a stylish boutique hotel near Patong and Kata in Phuket, palm-shaded sidewalk freshly swept clean beside parked holiday tour vans and tropical bougainvillea under bright Andaman morning sunlight, 35mm authentic newspaper photojournalism.',
  photo_cm_doitung:
    'Documentary photojournalism shot of a sleek modern white-and-green electric public transit bus gliding past the historic brick moat walls and lush trees of Chiang Mai Old City on a crisp cool December morning, pedestrians in light knit sweaters walking along the footpath, 35mm editorial photography.',
  photo_isaan_expo:
    'Atmospheric editorial photojournalism wide shot of Northeast Thailand Isaan countryside at dawn during a sharp December cold snap, golden mist curling over rice fields and a quiet village road as local residents in warm knitted sweaters and scarves sip steaming morning coffee beside a wooden stall, 35mm documentary lens.',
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
