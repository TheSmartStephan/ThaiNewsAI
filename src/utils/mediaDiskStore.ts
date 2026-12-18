import fs from 'node:fs';
import path from 'node:path';
import { EDITIONS } from '../data/editions/index';
import {
  NANO_BANANA_PROMPTS,
  isSafeImageSource,
  normalizeEmbedVideoUrl,
} from '../data/sharedMedia';
import { LANGUAGES, type MediaSlotId } from '../data/types';
import { buildSharedMediaScript, buildStandaloneEditionHtml } from './htmlExporter';
import { syncCurrentIssueArchive } from './issueArchive';
import { dataUrlToBinary } from './zipExporter';

export const VALID_SLOT_IDS = new Set<string>(Object.keys(NANO_BANANA_PROMPTS));
export const ALLOWED_IMAGE_EXTS = ['jpg', 'png', 'webp', 'gif'] as const;
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB per uploaded photo

export interface DiskMediaState {
  /** Relative paths for static HTML & shared-media.js (e.g. 'img/photo_nat_cremation.jpg') */
  staticImages: Partial<Record<MediaSlotId, string>>;
  /** Root-relative paths for React SPA (e.g. '/img/photo_nat_cremation.jpg') */
  clientImages: Partial<Record<MediaSlotId, string>>;
  videoUrl: string;
}

export interface MediaSyncPatch {
  images?: Record<string, string | null>;
  videoUrl?: string | null;
}

export interface MediaSyncResult extends DiskMediaState {
  savedSlots: MediaSlotId[];
  removedSlots: MediaSlotId[];
}

export function isValidImageMagicBytes(ext: string, bytes: Uint8Array): boolean {
  if (bytes.byteLength < 12) return false;
  switch (ext) {
    case 'jpg':
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case 'png':
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    case 'gif':
      return bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38;
    case 'webp':
      return (
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    default:
      return false;
  }
}

function assertConfinedPath(baseDir: string, targetPath: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('Ungültiger Dateipfad außerhalb des /img-Ordners.');
  }
  return resolvedTarget;
}

function toClientImagePath(staticPath: string): string {
  if (/^img\//i.test(staticPath)) {
    return `/${staticPath}`;
  }
  return staticPath;
}

/**
 * Reads the persisted media mapping from `/img/` and `shared-media.js`.
 */
export function readDiskMediaState(rootDir: string): DiskMediaState {
  const imgDir = path.resolve(rootDir, 'img');
  const sharedMediaPath = path.resolve(rootDir, 'shared-media.js');
  const staticImages: Partial<Record<MediaSlotId, string>> = {};
  let videoUrl = '';

  // 1. Parse configured paths and videoUrl from shared-media.js if present
  if (fs.existsSync(sharedMediaPath)) {
    const content = fs.readFileSync(sharedMediaPath, 'utf8');
    for (const slotId of VALID_SLOT_IDS) {
      const slotRegex = new RegExp(`\\b${slotId}\\s*:\\s*"([^"]*)"`);
      const match = content.match(slotRegex);
      if (match && match[1].trim()) {
        const candidate = match[1].trim();
        if (isSafeImageSource(candidate)) {
          staticImages[slotId as MediaSlotId] = candidate.startsWith('/img/')
            ? candidate.slice(1)
            : candidate;
        }
      }
    }
    const videoMatch = content.match(/\bvideoUrl\s*:\s*"([^"]*)"/);
    if (videoMatch && videoMatch[1].trim()) {
      const normalized = normalizeEmbedVideoUrl(videoMatch[1].trim());
      if (normalized) {
        videoUrl = videoMatch[1].trim();
      }
    }
  }

  // 2. Also detect any real files placed directly inside /img/<slotId>.<ext>
  if (fs.existsSync(imgDir)) {
    for (const slotId of VALID_SLOT_IDS) {
      const existing = staticImages[slotId as MediaSlotId];
      if (existing && existing.startsWith('img/')) {
        const resolved = path.resolve(rootDir, existing);
        if (resolved.startsWith(imgDir + path.sep) && !fs.existsSync(resolved)) {
          delete staticImages[slotId as MediaSlotId];
        }
      }
      if (!staticImages[slotId as MediaSlotId]) {
        for (const ext of ALLOWED_IMAGE_EXTS) {
          const candidatePath = assertConfinedPath(imgDir, path.join(imgDir, `${slotId}.${ext}`));
          if (fs.existsSync(candidatePath)) {
            staticImages[slotId as MediaSlotId] = `img/${slotId}.${ext}`;
            break;
          }
        }
      }
    }
  }

  const clientImages: Partial<Record<MediaSlotId, string>> = {};
  for (const [k, v] of Object.entries(staticImages)) {
    if (v) {
      clientImages[k as MediaSlotId] = toClientImagePath(v);
    }
  }

  return { staticImages, clientImages, videoUrl };
}

function removeExistingSlotFiles(imgDir: string, slotId: MediaSlotId): void {
  if (!fs.existsSync(imgDir)) return;
  for (const ext of ALLOWED_IMAGE_EXTS) {
    const filePath = assertConfinedPath(imgDir, path.join(imgDir, `${slotId}.${ext}`));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

/**
 * Validates and persists uploaded photos directly into `/img/<slotId>.<ext>`,
 * updates `shared-media.js`, and regenerates all 7 static `thailand-aktuell-*.html` files.
 */
export function syncMediaToDisk(rootDir: string, patch: MediaSyncPatch): MediaSyncResult {
  const imgDir = path.resolve(rootDir, 'img');
  fs.mkdirSync(imgDir, { recursive: true });

  const current = readDiskMediaState(rootDir);
  const nextStaticImages: Partial<Record<MediaSlotId, string>> = { ...current.staticImages };
  let nextVideoUrl = current.videoUrl;
  const savedSlots: MediaSlotId[] = [];
  const removedSlots: MediaSlotId[] = [];

  if (patch.images && typeof patch.images === 'object') {
    for (const [rawSlotId, rawValue] of Object.entries(patch.images)) {
      if (!VALID_SLOT_IDS.has(rawSlotId)) {
        throw new Error(`Unbekannter Foto-Slot: ${rawSlotId}`);
      }
      const slotId = rawSlotId as MediaSlotId;

      if (rawValue === null || (typeof rawValue === 'string' && rawValue.trim() === '')) {
        removeExistingSlotFiles(imgDir, slotId);
        delete nextStaticImages[slotId];
        removedSlots.push(slotId);
        continue;
      }

      if (typeof rawValue !== 'string') {
        throw new Error(`Ungültiger Bildwert für Slot ${slotId}.`);
      }

      const trimmed = rawValue.trim();

      if (trimmed.startsWith('data:image/')) {
        const decoded = dataUrlToBinary(trimmed);
        if (!decoded) {
          throw new Error(`Ungültiges Bildformat für Slot ${slotId}.`);
        }
        if (!(ALLOWED_IMAGE_EXTS as readonly string[]).includes(decoded.ext)) {
          throw new Error(`Dateityp ${decoded.ext} wird nicht unterstützt.`);
        }
        if (decoded.bytes.byteLength > MAX_IMAGE_BYTES) {
          throw new Error(`Bilddatei für Slot ${slotId} überschreitet das Limit von 8 MB.`);
        }
        if (!isValidImageMagicBytes(decoded.ext, decoded.bytes)) {
          throw new Error(`Bilddaten für Slot ${slotId} entsprechen keiner gültigen Bilddatei.`);
        }

        removeExistingSlotFiles(imgDir, slotId);
        const filename = `${slotId}.${decoded.ext}`;
        const destPath = assertConfinedPath(imgDir, path.join(imgDir, filename));
        fs.writeFileSync(destPath, decoded.bytes);
        nextStaticImages[slotId] = `img/${filename}`;
        savedSlots.push(slotId);
        continue;
      }

      if (!isSafeImageSource(trimmed)) {
        throw new Error(`Unsichere Bildquelle für Slot ${slotId}.`);
      }

      const normalizedPath = trimmed.startsWith('/img/') ? trimmed.slice(1) : trimmed;
      nextStaticImages[slotId] = normalizedPath;
      savedSlots.push(slotId);
    }
  }

  if (patch.videoUrl !== undefined) {
    if (patch.videoUrl === null || patch.videoUrl.trim() === '') {
      nextVideoUrl = '';
    } else if (typeof patch.videoUrl === 'string') {
      const normalized = normalizeEmbedVideoUrl(patch.videoUrl);
      if (!normalized) {
        throw new Error('Ungültige Video-URL. Erlaubt sind nur http(s)-Links.');
      }
      nextVideoUrl = patch.videoUrl.trim();
    } else {
      throw new Error('Ungültige Video-URL.');
    }
  }

  // Persist central shared-media.js
  const sharedMediaPath = path.resolve(rootDir, 'shared-media.js');
  fs.writeFileSync(sharedMediaPath, buildSharedMediaScript(nextStaticImages, nextVideoUrl), 'utf8');

  // Mirror current issue into its dedicated archive subfolder (ausgaben/ausgabe-N/) without touching older issues
  const archive = syncCurrentIssueArchive(rootDir, nextStaticImages, nextVideoUrl);

  // Regenerate all 7 static HTML editions so /img paths, hidden prompts & archive list are immediately up to date
  for (const lang of LANGUAGES) {
    const edition = EDITIONS[lang.code];
    const html = buildStandaloneEditionHtml(edition, nextStaticImages, nextVideoUrl, {
      archivedIssues: archive.archivedIssues,
      linkContext: 'root-static',
    });
    fs.writeFileSync(path.resolve(rootDir, `thailand-aktuell-${lang.code}.html`), html, 'utf8');
  }

  const clientImages: Partial<Record<MediaSlotId, string>> = {};
  for (const [k, v] of Object.entries(nextStaticImages)) {
    if (v) {
      clientImages[k as MediaSlotId] = toClientImagePath(v);
    }
  }

  return {
    staticImages: nextStaticImages,
    clientImages,
    videoUrl: nextVideoUrl,
    savedSlots,
    removedSlots,
  };
}
