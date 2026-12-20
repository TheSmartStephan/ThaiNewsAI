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

export const CURRENT_ISSUE_NUMBER = 8;
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const CURRENT_ISSUE_DATE_LABEL = 'Sonntag, 20. Dezember 2026';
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

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue8_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue8_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 8 · 20. Dezember 2026).
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of respectful crowds of Thai citizens and international visitors dressed in modest black and white attire walking along shaded pathways toward the golden Royal Crematorium pavilion at Sanam Luang in Bangkok on its December 20 public opening morning, crisp cool breeze under bright morning clouds, 35mm authentic broadsheet photography.',
  photo_nat_tourism_fee:
    'Documentary editorial photograph of a young Thai commuter holding a smartphone displaying a digital driving license renewal interface outside a bright modern Department of Land Transport service office in Bangkok, orderly glass counters and traffic signs softly blurred in the background, crisp 50mm newspaper photojournalism.',
  photo_bkk_rattanakosin:
    'Wide-angle editorial photojournalism shot outside Bangkok Don Mueang International Airport transit terminal where a sleek modern red-and-white intercity coach bus connects directly with arriving air travelers wheeling holiday luggage toward cross-border routes to Laos, warm morning light, 35mm documentary lens.',
  photo_bkk_ferry:
    'Editorial documentary photograph of Thai narcotics suppression and customs officers inspecting seized sealed parcels and confectionery boxes laid out neatly on an evidence table during a formal Bangkok police briefing, stern professional lighting, authentic 50mm newspaper photojournalism.',
  photo_pty_tomorrowland:
    'Wide editorial photojournalism shot of Pattaya Beach Road illuminated with festive Christmas arches and warm golden holiday lights at twilight, palm-lined promenade filled with smiling winter tourists strolling in a cool evening breeze alongside calm Tourist Police officers, crisp 35mm documentary photography.',
  photo_samui_pier:
    'Editorial photojournalism wide view of hillside luxury villas and tropical boutique resorts overlooking the turquoise bay and coconut palms of Koh Samui under scattered December Gulf clouds, warm coastal sunlight reflecting on moored boats below, 35mm architectural travel reportage.',
  photo_chang_bay:
    'Wide scenic documentary photograph of lush emerald rainforest hills meeting a pristine white-sand cove on Koh Chang in Trat province, wooden eco-friendly excursion boats anchored in crystal-clear turquoise water with tourists walking along a clean palm-shaded beach, 35mm newspaper photography.',
  photo_phuket_traffic:
    'Editorial photojournalism shot along a busy palm-lined Phuket arterial road near Cherng Talay and Patong during peak holiday departure traffic, uniformed Thai police officers calmly directing tour vans and airport shuttles beneath bright Andaman sunlight, crisp 35mm documentary photography.',
  photo_cm_doitung:
    'Vibrant editorial photojournalism wide shot of the Charming Chiang Mai Flower Festival at PAO Park on a crisp cool December morning, colorful rows of blooming winter tulips and marigolds bathed in golden sunlight as visitors in light sweaters stroll along garden paths beneath misty northern hills, 35mm documentary lens.',
  photo_isaan_expo:
    'Atmospheric editorial photojournalism wide shot across the golden rice plains of Northeast Thailand Isaan under a brisk December cold front, wind rustling tall sugar palms while local farmers in knitted jackets and scarves walk beside a misty rural road at sunrise, 35mm broadsheet photography.',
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
