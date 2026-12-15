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
  // Beispiel: photo_nat_cremation: '/images/cremation.jpg',
};

export const DEFAULT_SHARED_VIDEO_URL = '';

export const CARTOON_IMAGE_PATH = '/src/assets/images/thai_7eleven_dog_cartoon_1797341577847.jpg';

export const SHARED_MEDIA_STORAGE_KEY = 'thailand_aktuell_shared_media_v1';
export const SHARED_VIDEO_STORAGE_KEY = 'thailand_aktuell_shared_video_v1';

/**
 * Exakte englische Bild-Prompts für Nano Banana 3.
 * Werden automatisch ausgeblendet, sobald ein Foto in den jeweiligen Slot eingefügt wurde.
 */
export const NANO_BANANA_PROMPTS: Record<MediaSlotId, string> = {
  photo_nat_cremation:
    'Editorial photojournalism wide shot of traditional golden Thai royal ceremonial pavilions and ornate golden spires being illuminated at dusk around Sanam Luang in Bangkok, respectful citizens in black attire walking calmly along floral-lined walkways, warm golden hour twilight sky, crisp architectural detail, 35mm documentary lens, natural film grain, realistic newspaper photography.',
  photo_nat_tourism_fee:
    'Documentary editorial photograph inside Suvarnabhumi International Airport arrivals concourse in Bangkok, diverse international travelers rolling suitcases past modern glass-and-steel architecture and glowing Thai welcome signage, natural daylight streaming through skylights, candid journalistic perspective, 50mm lens, authentic travel reportage.',
  photo_bkk_rattanakosin:
    'Wide-angle photojournalism view of Ratchadamnoen Avenue and the gleaming white walls and golden spires of the Grand Palace in Bangkok during early morning preparations, neat ceremonial traffic barriers, uniformed Thai traffic officers guiding commuters, warm tropical sunrise light, crisp editorial color grading.',
  photo_bkk_ferry:
    'Editorial documentary photograph of traditional Thai wooden and steel commuter ferries crossing the shimmering Chao Phraya River in Bangkok near Sathorn Pier with modern glass riverfront architecture in the background, dramatic late afternoon sun reflecting on rippling water, authentic photojournalism, 35mm Leica look.',
  photo_pty_tomorrowland:
    'Vibrant twilight editorial photograph of an enormous open-air electronic music festival main stage surrounded by palm trees near Pattaya, Thailand, illuminated stage rigging and warm golden spotlight beams glowing above an energetic international crowd, Pattaya coastal hills in the distance, authentic concert photojournalism.',
  photo_samui_pier:
    'Editorial travel photography of Nathon Pier on Koh Samui at bright tropical morning, a sleek white high-speed passenger catamaran docking beside turquoise Gulf of Thailand waters, travelers stepping onto the pier with lush coconut-palm hills rising under scattered monsoon-clearing clouds, crisp documentary lighting.',
  photo_chang_bay:
    'Wide scenic photojournalism shot of a classic white-and-blue Thai roll-on car ferry crossing calm emerald waters toward the steep jungle-covered mountains of Koh Chang in Trat province, tourists leaning on the upper deck railing enjoying the ocean breeze, bright mid-December sunshine, natural editorial colors.',
  photo_phuket_traffic:
    'Documentary wide-angle photograph looking down over the winding coastal hillside road of Patong Hill in Phuket at golden sunset, a dense snake of red taillights from taxis, minivans, and scooters descending toward Patong Bay and the Andaman Sea, atmospheric warm haze, realistic editorial reportage.',
  photo_cm_doitung:
    'Breathtaking early morning documentary photograph from a mountain ridge in Chiang Mai and Chiang Rai overlooking a vast white sea of mist rolling through emerald pine valleys at sunrise, Thai travelers wearing light jackets watching the golden dawn from a wooden viewpoint terrace, crisp cool winter light.',
  photo_isaan_expo:
    'Bright editorial photograph of a sprawling international horticultural exhibition park in Udon Thani, Northeast Thailand, featuring colorful tropical orchid pavilions, manicured lotus ponds, and shaded wooden walkways filled with strolling Thai and international visitors under clear blue December skies.',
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
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(trimmed)) return true;
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
