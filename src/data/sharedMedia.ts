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

export const CURRENT_ISSUE_NUMBER = 6;
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const CURRENT_ISSUE_DATE_LABEL = 'Donnerstag, 17. Dezember 2026';
export const ISSUES_ARCHIVE_DIR = 'ausgaben';

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue6_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue6_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 6 · 17. Dezember 2026).
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of a solemn Thai royal procession moving from the golden crematorium at Sanam Luang toward the gleaming white walls and spires of the Grand Palace in Bangkok on a bright December morning, royal guards in crisp ceremonial dress escorting gilded royal reliquary palanquins while respectful mourners in black bow along Ratchadamnoen Avenue, 35mm documentary lens, natural daylight, authentic broadsheet photography.',
  photo_nat_tourism_fee:
    'Documentary editorial photograph of a bustling Thai small-business e-commerce packing studio in Bangkok, young Thai shop owners boxing parcels and checking online marketplace fee dashboards on a laptop surrounded by neatly stacked shipping cartons, warm natural window light, candid 50mm photojournalism, realistic editorial colors.',
  photo_bkk_rattanakosin:
    'Wide-angle photojournalism view of Bangkok historic Rattanakosin district and Democracy Monument on a clear Thursday morning as ordinary commuter buses, tuk-tuks, and office workers return to streets lined with solemn black-and-white mourning ribbons after a national holiday, soft golden morning sunlight, crisp 35mm documentary style.',
  photo_bkk_ferry:
    'Editorial documentary photograph of Bangkok skyline and elevated BTS Skytrain viaduct seen across the Chao Phraya River under a thick pale orange-gray December PM2.5 winter smog haze, commuters wearing face masks walking along an urban skywalk in the foreground, authentic 50mm photojournalism, muted natural daylight tones.',
  photo_pty_tomorrowland:
    'Documentary editorial photograph of Pattaya Beach Road and the glowing entrance of Walking Street at dusk in Thailand, uniformed Thai Tourist Police officers patrolling calmly beside palm trees while holidaymakers stroll along the lively coastal promenade under warm twilight skies, crisp 35mm newspaper photography.',
  photo_samui_pier:
    'Editorial travel photojournalism wide shot of Mu Ko Ang Thong National Marine Park near Koh Samui, emerald limestone karst islands rising dramatically out of turquoise Gulf of Thailand waters with a sleek white tour speedboat arriving on reopening day under crisp December sunshine and scattered tropical clouds, natural documentary colors.',
  photo_chang_bay:
    'Wide scenic photojournalism shot of Laem Ngop pier and emerald coastal waters in Trat province looking toward the lush rainforest peaks of Koh Chang, European winter holidaymakers with backpacks and luggage boarding a gleaming white passenger ferry under bright blue December skies, 35mm editorial travel reportage.',
  photo_phuket_traffic:
    'Editorial documentary street photograph of a busy tropical hillside road in Kata, Phuket, lined with palm trees, roadside restaurants, and colorful tour vans navigating steep coastal curves under bright Andaman sunlight, Thai traffic cones and municipal safety signage visible along the curb, authentic 35mm photojournalism.',
  photo_cm_doitung:
    'Documentary photojournalism shot in San Kamphaeng district, Chiang Mai, showing traditional northern Thai Lanna teak-wood village houses framed by morning winter mist and lush tropical gardens, a local Thai fire-rescue pickup parked quietly along a narrow lane in crisp cool December morning light, 50mm realistic editorial reportage.',
  photo_isaan_expo:
    'Atmospheric editorial photojournalism wide shot of an early-morning winter mist drifting across golden rice stubbles and village roads in Northeast Thailand (Isaan) as local residents wearing light knit sweaters and scarves sip hot coffee at a roadside wooden stall under a crisp pale December sunrise, 35mm documentary lens, natural warm tones.',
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
          images[key as MediaSlotId] = val.trim();
        }
      }
    }
    const rawVideo = store.getItem(SHARED_VIDEO_STORAGE_KEY);
    if (rawVideo && rawVideo.trim().length > 0) {
      videoUrl = rawVideo.trim();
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
    next[slotId] = imageUrl.trim();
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
  const cleaned = videoUrl ? videoUrl.trim() : '';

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

/**
 * Converts standard YouTube or Vimeo watch links into safe embed URLs.
 * Returns null if the URL protocol is unsafe (blocks javascript:, data:, etc.).
 */
export function normalizeEmbedVideoUrl(rawUrl: string): { kind: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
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

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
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
