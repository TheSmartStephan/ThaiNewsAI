import type { ArticleData, LangCode } from '../data/types';

export type ArticleSpeechStatus = 'idle' | 'playing' | 'paused';

export interface ArticleSpeechState {
  activeArticleId: string | null;
  status: ArticleSpeechStatus;
  chunkIndex: number;
  totalChunks: number;
  supported: boolean;
}

export interface SpeechUiLabels {
  listenLabel: string;
  pauseLabel: string;
  resumeLabel: string;
  stopLabel: string;
  readingStatusLabel: string;
  pausedStatusLabel: string;
  unsupportedLabel: string;
  readArticleAria: (headline: string) => string;
}

export const SPEECH_LANG_TAGS: Record<LangCode, string> = {
  de: 'de-DE',
  th: 'th-TH',
  en: 'en-US',
  ru: 'ru-RU',
  zh: 'zh-CN',
  fr: 'fr-FR',
  es: 'es-ES',
};

export const SPEECH_UI_LABELS: Record<LangCode, SpeechUiLabels> = {
  de: {
    listenLabel: 'Vorlesen',
    pauseLabel: 'Pause',
    resumeLabel: 'Fortsetzen',
    stopLabel: 'Stopp',
    readingStatusLabel: 'Liest vor',
    pausedStatusLabel: 'Pausiert',
    unsupportedLabel: 'Vorlesen wird von diesem Browser nicht unterstützt.',
    readArticleAria: (headline) => `Artikel vorlesen: ${headline}`,
  },
  th: {
    listenLabel: 'ฟังข่าว',
    pauseLabel: 'พักชั่วคราว',
    resumeLabel: 'เล่นต่อ',
    stopLabel: 'หยุด',
    readingStatusLabel: 'กำลังอ่าน',
    pausedStatusLabel: 'หยุดชั่วคราว',
    unsupportedLabel: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง',
    readArticleAria: (headline) => `ฟังบทความ: ${headline}`,
  },
  en: {
    listenLabel: 'Listen',
    pauseLabel: 'Pause',
    resumeLabel: 'Resume',
    stopLabel: 'Stop',
    readingStatusLabel: 'Reading',
    pausedStatusLabel: 'Paused',
    unsupportedLabel: 'Read aloud is not supported in this browser.',
    readArticleAria: (headline) => `Listen to article: ${headline}`,
  },
  ru: {
    listenLabel: 'Слушать',
    pauseLabel: 'Пауза',
    resumeLabel: 'Продолжить',
    stopLabel: 'Стоп',
    readingStatusLabel: 'Чтение',
    pausedStatusLabel: 'На паузе',
    unsupportedLabel: 'Озвучивание не поддерживается этим браузером.',
    readArticleAria: (headline) => `Прослушать статью: ${headline}`,
  },
  zh: {
    listenLabel: '朗读',
    pauseLabel: '暂停',
    resumeLabel: '继续',
    stopLabel: '停止',
    readingStatusLabel: '朗读中',
    pausedStatusLabel: '已暂停',
    unsupportedLabel: '当前浏览器不支持语音朗读。',
    readArticleAria: (headline) => `朗读报道：${headline}`,
  },
  fr: {
    listenLabel: 'Écouter',
    pauseLabel: 'Pause',
    resumeLabel: 'Reprendre',
    stopLabel: 'Arrêter',
    readingStatusLabel: 'Lecture',
    pausedStatusLabel: 'En pause',
    unsupportedLabel: 'La lecture audio n’est pas prise en charge par ce navigateur.',
    readArticleAria: (headline) => `Écouter l’article : ${headline}`,
  },
  es: {
    listenLabel: 'Escuchar',
    pauseLabel: 'Pausa',
    resumeLabel: 'Reanudar',
    stopLabel: 'Detener',
    readingStatusLabel: 'Leyendo',
    pausedStatusLabel: 'En pausa',
    unsupportedLabel: 'La lectura en voz alta no es compatible con este navegador.',
    readArticleAria: (headline) => `Escuchar artículo: ${headline}`,
  },
};

function ensureSentenceEnding(segment: string): string {
  const trimmed = segment.trim();
  if (!trimmed) return '';
  if (/[.!?。！？…]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

/**
 * Composes clean, natural spoken text for an article (headline, optional subheadline, and paragraphs).
 */
export function buildArticleSpeechText(
  article: Pick<ArticleData, 'headline' | 'subheadline' | 'paragraphs'>
): string {
  const parts: string[] = [];
  if (article.headline?.trim()) {
    parts.push(ensureSentenceEnding(article.headline));
  }
  if (article.subheadline?.trim()) {
    parts.push(ensureSentenceEnding(article.subheadline));
  }
  for (const para of article.paragraphs) {
    const clean = para.replace(/\s+/g, ' ').trim();
    if (clean) {
      parts.push(ensureSentenceEnding(clean));
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Splits spoken text into sentence-aligned chunks <= maxChunkChars to prevent Chrome/Chromium's
 * known Web Speech API timeout on long utterances while preserving natural cadence across
 * Latin, Cyrillic, Thai, and Chinese scripts.
 */
export function splitSpeechChunks(text: string, maxChunkChars = 220): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChunkChars) return [cleaned];

  // Split on sentence boundaries (keeping punctuation attached)
  const rawSentences = cleaned
    .split(/(?<=[.!?。！？])\s+|(?<=[。！？])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  const pushOversized = (sentence: string) => {
    let remaining = sentence.trim();
    while (remaining.length > maxChunkChars) {
      const slice = remaining.slice(0, maxChunkChars);
      // Try to split on comma/semicolon/colon/space near the end of the slice
      const splitAt = Math.max(
        slice.lastIndexOf(', '),
        slice.lastIndexOf('; '),
        slice.lastIndexOf('，'),
        slice.lastIndexOf('、'),
        slice.lastIndexOf(' ')
      );
      if (splitAt > Math.floor(maxChunkChars * 0.45)) {
        chunks.push(remaining.slice(0, splitAt + 1).trim());
        remaining = remaining.slice(splitAt + 1).trim();
      } else {
        chunks.push(slice.trim());
        remaining = remaining.slice(maxChunkChars).trim();
      }
    }
    if (remaining) {
      chunks.push(remaining);
    }
  };

  for (const sentence of rawSentences) {
    if (sentence.length > maxChunkChars) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushOversized(sentence);
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxChunkChars) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = sentence;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

export interface MinimalSpeechVoice {
  lang: string;
  name: string;
  localService?: boolean;
  default?: boolean;
}

/**
 * Selects the best available SpeechSynthesisVoice for the requested newspaper language.
 */
export function selectBestVoice<T extends MinimalSpeechVoice>(
  voices: readonly T[],
  lang: LangCode
): T | null {
  if (!voices || voices.length === 0) return null;
  const preferredTag = SPEECH_LANG_TAGS[lang].toLowerCase();
  const basePrefix = lang.toLowerCase();

  const exactMatches = voices.filter((v) => (v.lang || '').toLowerCase().replace('_', '-') === preferredTag);
  if (exactMatches.length > 0) {
    return exactMatches.find((v) => v.localService) ?? exactMatches[0];
  }

  const prefixMatches = voices.filter((v) => {
    const normalized = (v.lang || '').toLowerCase().replace('_', '-');
    return normalized === basePrefix || normalized.startsWith(`${basePrefix}-`);
  });
  if (prefixMatches.length > 0) {
    return prefixMatches.find((v) => v.localService) ?? prefixMatches[0];
  }

  return null;
}

export interface SpeechSynthesisLike {
  speaking?: boolean;
  paused?: boolean;
  getVoices?: () => MinimalSpeechVoice[];
  speak: (utterance: SpeechSynthesisUtteranceLike) => void;
  cancel: () => void;
  pause?: () => void;
  resume?: () => void;
}

export interface SpeechSynthesisUtteranceLike {
  text: string;
  lang: string;
  rate: number;
  pitch: number;
  voice?: MinimalSpeechVoice | null;
  onend: ((ev?: unknown) => void) | null;
  onerror: ((ev?: unknown) => void) | null;
}

export type UtteranceFactory = (text: string) => SpeechSynthesisUtteranceLike;

export interface ArticleSpeechController {
  getState: () => ArticleSpeechState;
  subscribe: (listener: (state: ArticleSpeechState) => void) => () => void;
  toggleArticle: (articleId: string, text: string, lang: LangCode) => void;
  stop: () => void;
  dispose: () => void;
}

/**
 * Creates a single-active-article Web Speech API playback controller with chunk chaining,
 * reliable Play/Pause/Resume (including fallback when native pause is unsupported), and Stop.
 */
export function createArticleSpeechController(options?: {
  getSynthesis?: () => SpeechSynthesisLike | null;
  createUtterance?: UtteranceFactory;
}): ArticleSpeechController {
  const getSynthesis =
    options?.getSynthesis ??
    (() =>
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance !== 'undefined'
        ? (window.speechSynthesis as unknown as SpeechSynthesisLike)
        : null);

  const createUtterance: UtteranceFactory =
    options?.createUtterance ??
    ((text: string) =>
      new window.SpeechSynthesisUtterance(text) as unknown as SpeechSynthesisUtteranceLike);

  const listeners = new Set<(state: ArticleSpeechState) => void>();
  let sessionToken = 0;
  let chunks: string[] = [];
  let activeLang: LangCode = 'de';
  let state: ArticleSpeechState = {
    activeArticleId: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    supported: Boolean(getSynthesis()),
  };

  function emit(next: Partial<ArticleSpeechState>) {
    state = { ...state, ...next };
    for (const listener of listeners) {
      listener(state);
    }
  }

  function speakChunkAt(index: number, token: number) {
    const synth = getSynthesis();
    if (!synth || token !== sessionToken) return;

    if (index >= chunks.length) {
      chunks = [];
      emit({ activeArticleId: null, status: 'idle', chunkIndex: 0, totalChunks: 0 });
      return;
    }

    emit({ status: 'playing', chunkIndex: index, totalChunks: chunks.length });

    const utterance = createUtterance(chunks[index]);
    utterance.lang = SPEECH_LANG_TAGS[activeLang];
    utterance.rate = 1;
    utterance.pitch = 1;
    try {
      const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      const voice = selectBestVoice(voices, activeLang);
      if (voice) {
        utterance.voice = voice;
      }
    } catch {
      // Ignore voice enumeration issues and rely on utterance.lang
    }

    utterance.onend = () => {
      if (token !== sessionToken || state.status !== 'playing') return;
      speakChunkAt(index + 1, token);
    };
    utterance.onerror = () => {
      if (token !== sessionToken) return;
      // Only reset if this utterance was actively playing (not cancelled for pause/stop)
      if (state.status === 'playing') {
        chunks = [];
        emit({ activeArticleId: null, status: 'idle', chunkIndex: 0, totalChunks: 0 });
      }
    };

    synth.speak(utterance);
  }

  function stop() {
    sessionToken += 1;
    chunks = [];
    const synth = getSynthesis();
    if (synth) {
      try {
        synth.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    if (state.activeArticleId !== null || state.status !== 'idle') {
      emit({ activeArticleId: null, status: 'idle', chunkIndex: 0, totalChunks: 0 });
    }
  }

  function toggleArticle(articleId: string, text: string, lang: LangCode) {
    const synth = getSynthesis();
    if (!synth) {
      emit({ supported: false });
      return;
    }

    // Same article currently playing -> pause
    if (state.activeArticleId === articleId && state.status === 'playing') {
      emit({ status: 'paused' });
      try {
        if (typeof synth.pause === 'function') {
          synth.pause();
        }
      } catch {
        // Fallback handled on resume
      }
      return;
    }

    // Same article currently paused -> resume
    if (state.activeArticleId === articleId && state.status === 'paused') {
      if (synth.paused && typeof synth.resume === 'function') {
        emit({ status: 'playing' });
        try {
          synth.resume();
          return;
        } catch {
          // Fall through to chunk replay
        }
      }
      // Reliable fallback when native synth.pause() is unsupported or lost queue
      sessionToken += 1;
      const token = sessionToken;
      try {
        synth.cancel();
      } catch {
        // Ignore
      }
      speakChunkAt(state.chunkIndex, token);
      return;
    }

    // New article (or idle) -> stop any previous speech and start fresh
    const nextChunks = splitSpeechChunks(text);
    if (nextChunks.length === 0) return;

    sessionToken += 1;
    const token = sessionToken;
    chunks = nextChunks;
    activeLang = lang;

    try {
      synth.cancel();
    } catch {
      // Ignore
    }

    emit({
      activeArticleId: articleId,
      status: 'playing',
      chunkIndex: 0,
      totalChunks: nextChunks.length,
      supported: true,
    });
    speakChunkAt(0, token);
  }

  const handleBeforeUnload = () => {
    stop();
  };
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('beforeunload', handleBeforeUnload);
  }

  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      listener(state);
      return () => {
        listeners.delete(listener);
      };
    },
    toggleArticle,
    stop,
    dispose: () => {
      stop();
      listeners.clear();
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('beforeunload', handleBeforeUnload);
      }
    },
  };
}
