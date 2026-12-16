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

export const CURRENT_ISSUE_NUMBER = 5;
export const CURRENT_ISSUE_SLUG = `ausgabe-${CURRENT_ISSUE_NUMBER}`;
export const CURRENT_ISSUE_DATE_LABEL = 'Mittwoch, 16. Dezember 2026';
export const ISSUES_ARCHIVE_DIR = 'ausgaben';

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_issue5_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_issue5_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3 (Ausgabe Nr. 5 · 16. Dezember 2026).
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of a solemn Thai royal ceremonial procession advancing toward an ornate golden royal crematorium pavilion at Sanam Luang in Bangkok on a bright December morning, respectful crowds in black mourning attire lining Ratchadamnoen Avenue, gleaming golden spires against a soft sky, 35mm documentary lens, natural film grain, realistic newspaper photography.',
  photo_nat_tourism_fee:
    'Documentary editorial photograph inside Suvarnabhumi International Airport arrivals concourse in Bangkok, international travelers rolling suitcases past modern glass-and-steel architecture and glowing Thai immigration and welcome signage, natural daylight streaming through skylights, candid journalistic perspective, 50mm lens, authentic travel reportage.',
  photo_bkk_rattanakosin:
    'Wide-angle photojournalism view of Rattanakosin Island and the white walls of the Grand Palace in Bangkok on a solemn national holiday morning, neat ceremonial flower pavilions with citizens in black holding white sandalwood flowers, uniformed Thai traffic officers guiding calm pedestrian crowds, warm tropical morning light, crisp editorial color grading.',
  photo_bkk_ferry:
    'Editorial documentary photograph of Bangkok skyline along Phahon Yothin Road and elevated transit tracks in Bang Khen district under a pale December winter haze, emergency barriers near an urban construction site with calm traffic moving past, authentic photojournalism, 35mm lens, realistic daylight tones.',
  photo_pty_tomorrowland:
    'Dramatic evening photojournalism shot of a sudden heavy December rainstorm in Pattaya, Thailand, glistening flooded street reflecting neon shop signs and flashing amber lights of municipal rescue pickup trucks warning motorists, pedestrians holding umbrellas along elevated sidewalks, realistic documentary night photography.',
  photo_samui_pier:
    'Editorial travel photograph of Nathon Pier on Koh Samui at bright tropical morning, a sleek white high-speed passenger catamaran docking beside turquoise Gulf of Thailand waters loaded with festive pre-Christmas travelers heading toward Koh Phangan, lush coconut-palm hills rising under scattered monsoon clouds, crisp documentary lighting.',
  photo_chang_bay:
    'Wide scenic photojournalism shot of a classic white-and-blue Thai roll-on car ferry crossing calm emerald waters toward the steep jungle-covered mountains of Koh Chang in Trat province, holidaymakers and vehicles lining the deck under bright mid-December sunshine, natural editorial colors.',
  photo_phuket_traffic:
    'Editorial photojournalism wide shot of Wat Chalong temple courtyard in Phuket on a solemn December day, respectful local residents in black attire queuing peacefully with white sandalwood flowers beneath gleaming red-and-gold Thai temple roofs, bright Andaman sunlight, authentic documentary reportage.',
  photo_cm_doitung:
    'Moving documentary editorial photograph in Chiang Mai, Northern Thailand, showing elders and community members from Akha, Karen, Lahu, and Lisu highland ethnic groups dressed in richly embroidered traditional tribal attire holding white sandalwood tribute flowers with serene dignity, crisp cool morning light, 50mm photojournalism.',
  photo_isaan_expo:
    'Editorial photojournalism photograph of Thai archaeologists from the Fine Arts Department carefully excavating an ancient weathered 11th-century Khmer sandstone sculpture and stone pedestal at a rural heritage excavation trench in Nakhon Ratchasima (Korat), Northeast Thailand, shaded canopy overhead, clear December sunlight, authentic archaeological reportage.',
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
