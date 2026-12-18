import { useState } from 'react';
import { Film, Play, ShieldCheck, Trash2 } from 'lucide-react';
import { PRIVACY_COPY } from '../data/privacyConsent';
import { normalizeEmbedVideoUrl } from '../data/sharedMedia';
import type { EditionUI, LangCode } from '../data/types';

interface VideoPlaceholderProps {
  activeLang: LangCode;
  ui: EditionUI;
  videoUrl: string;
  isLiveReadOnly?: boolean;
  allowExternalMedia?: boolean;
  onAllowExternalMedia?: () => void;
  onOpenCookieSettings?: () => void;
  onSaveVideo: (url: string | null) => void;
}

export function VideoPlaceholder({
  activeLang,
  ui,
  videoUrl,
  isLiveReadOnly = false,
  allowExternalMedia = false,
  onAllowExternalMedia,
  onOpenCookieSettings,
  onSaveVideo,
}: VideoPlaceholderProps) {
  const [draftUrl, setDraftUrl] = useState(videoUrl);
  const [errorMsg, setErrorMsg] = useState('');
  const [showEditor, setShowEditor] = useState(false);

  const normalized = videoUrl ? normalizeEmbedVideoUrl(videoUrl) : null;
  const privacyCopy = PRIVACY_COPY[activeLang];

  if (isLiveReadOnly && !normalized) {
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      setErrorMsg('Bitte eine gültige http(s):// Video-URL eingeben.');
      return;
    }
    const check = normalizeEmbedVideoUrl(trimmed);
    if (!check) {
      setErrorMsg('Ungültige URL. Unterstützt werden YouTube, Vimeo und direkte MP4/WebM-Links.');
      return;
    }
    setErrorMsg('');
    onSaveVideo(trimmed);
    setShowEditor(false);
  }

  return (
    <section
      aria-label={ui.videoHeading}
      data-testid="national-video-slot"
      className="h-full flex flex-col border border-[#161412] bg-[#EFECE3] p-4 sm:p-5 break-inside-avoid"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-[#CBC4B6]">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#8B1E24]" aria-hidden="true" />
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#161412]">
            {ui.videoHeading}
          </h3>
        </div>
        {!isLiveReadOnly && (
          <div className="flex items-center gap-2 no-print">
            {normalized ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setDraftUrl(videoUrl);
                    setShowEditor((v) => !v);
                  }}
                  className="px-2.5 py-1 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
                >
                  {ui.videoInsertButton}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSaveVideo(null);
                    setDraftUrl('');
                    setShowEditor(false);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-sans font-medium text-[#8B1E24] border border-[#C8A4A6] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {ui.videoRemoveButton}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowEditor((v) => !v)}
                className="px-3 py-1 text-xs font-sans font-medium text-[#F8F5EE] bg-[#161412] hover:bg-[#332E29] transition-colors whitespace-nowrap"
              >
                {ui.videoInsertButton}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="w-full">
        {normalized ? (
          normalized.kind === 'iframe' && !allowExternalMedia ? (
            <div
              data-testid="video-consent-gate"
              className="aspect-video w-full border border-[#161412] bg-[#F8F5EE] flex flex-col items-center justify-center p-6 text-center"
            >
              <ShieldCheck className="w-7 h-7 text-[#8B1E24] mb-2" aria-hidden="true" />
              <p className="font-display text-base sm:text-lg font-bold text-[#161412]">
                {privacyCopy.videoGateTitle}
              </p>
              <p className="font-serif text-xs sm:text-sm text-[#524B42] max-w-md mt-1.5 leading-relaxed">
                {privacyCopy.videoGateBody}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {onAllowExternalMedia && (
                  <button
                    type="button"
                    onClick={onAllowExternalMedia}
                    className="px-4 py-2 text-xs font-sans font-semibold text-[#F8F5EE] bg-[#161412] hover:bg-[#332E29] transition-colors"
                  >
                    {privacyCopy.videoGateAllowButton}
                  </button>
                )}
                {onOpenCookieSettings && (
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="px-3.5 py-2 text-xs font-sans font-semibold text-[#161412] border border-[#161412] bg-[#EFECE3] hover:bg-white transition-colors"
                  >
                    {privacyCopy.cookieSettingsButton}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="aspect-video w-full bg-[#161412] border border-[#161412] overflow-hidden">
              {normalized.kind === 'video' ? (
                <video src={normalized.src} controls className="w-full h-full object-contain" />
              ) : (
                <iframe
                  src={normalized.src}
                  title={ui.videoHeading}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )
        ) : (
          <div className="aspect-video w-full border border-dashed border-[#8A8275] bg-[#F8F5EE] flex flex-col items-center justify-center p-5 text-center">
            <div className="w-11 h-11 border border-[#161412] flex items-center justify-center mb-2.5 bg-[#EFECE3]">
              <Play className="w-5 h-5 text-[#8B1E24] ml-0.5" aria-hidden="true" />
            </div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#524B42]">
              16:9 · Video-Platzhalter
            </span>
            <span className="font-mono text-[11px] text-[#6E665B] mt-1">
              YouTube / Vimeo / MP4
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#D6D0C4] flex flex-col justify-between flex-1">
        <div>
          {!normalized && (
            <p className="font-display text-base sm:text-lg font-bold text-[#161412] leading-snug text-balance mb-1">
              {ui.videoPlaceholderTitle}
            </p>
          )}
          <p className="font-serif italic text-xs sm:text-sm text-[#3A352E] leading-relaxed">
            {ui.videoCaption}
          </p>
        </div>

        {showEditor && (
          <form onSubmit={handleSubmit} className="mt-3 pt-3 border-t border-[#CBC4B6] no-print">
            <div className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="national-video-url-input" className="sr-only">
                {ui.videoInsertButton}
              </label>
              <input
                id="national-video-url-input"
                type="url"
                value={draftUrl}
                onChange={(e) => {
                  setDraftUrl(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder={ui.videoUrlPlaceholder}
                className="flex-1 min-w-0 px-3 py-2 text-xs font-mono bg-[#F8F5EE] border border-[#9A9184] text-[#161412] focus:outline-none focus:border-[#8B1E24]"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-sans font-semibold bg-[#8B1E24] text-[#F8F5EE] hover:bg-[#6E161B] transition-colors whitespace-nowrap"
              >
                {ui.videoInsertButton}
              </button>
            </div>
            {errorMsg && (
              <p role="alert" className="text-xs font-sans text-[#8B1E24] mt-1.5">
                {errorMsg}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
