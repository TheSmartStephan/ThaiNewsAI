import { useState } from 'react';
import { Camera, Check, Copy, ImagePlus, Trash2 } from 'lucide-react';
import { NANO_BANANA_PROMPTS, upgradeToHttpsUrl } from '../data/sharedMedia';
import type { EditionUI, LangCode, MediaSlotId } from '../data/types';

interface ArticlePhotoSlotProps {
  slotId: MediaSlotId;
  caption: string;
  imageUrl?: string;
  activeLang: LangCode;
  ui: EditionUI;
  isLiveReadOnly?: boolean;
  mediaHydrated?: boolean;
  onOpenInsert: (slotId: MediaSlotId, caption: string) => void;
  onRemoveImage: (slotId: MediaSlotId) => void;
}

export function ArticlePhotoSlot({
  slotId,
  caption,
  imageUrl,
  activeLang,
  ui,
  isLiveReadOnly = false,
  mediaHydrated = true,
  onOpenInsert,
  onRemoveImage,
}: ArticlePhotoSlotProps) {
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const safeImageUrl = imageUrl ? upgradeToHttpsUrl(imageUrl) : undefined;
  const hasValidImage = Boolean(safeImageUrl && !imgFailed);
  const promptText = NANO_BANANA_PROMPTS[slotId];

  if (!hasValidImage && (isLiveReadOnly || !mediaHydrated)) {
    return null;
  }

  async function handleCopyPrompt() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  }

  return (
    <figure className="my-3.5 break-inside-avoid" data-testid={`photo-slot-${slotId}`}>
      {hasValidImage ? (
        <div className="relative group border border-[#161412] bg-[#EFECE3] overflow-hidden">
          <img
            src={safeImageUrl}
            alt={caption}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full aspect-[16/10] object-cover block"
          />
          {!isLiveReadOnly && (
            <div className="no-print absolute top-2 right-2 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => onOpenInsert(slotId, caption)}
                aria-label={`${ui.replacePhotoLabel}: ${slotId}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-sans font-semibold bg-[#161412]/90 text-[#F8F5EE] hover:bg-[#161412] transition-colors"
              >
                <ImagePlus className="w-3 h-3" aria-hidden="true" />
                {ui.replacePhotoLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setImgFailed(false);
                  onRemoveImage(slotId);
                }}
                aria-label={`${ui.removePhotoLabel}: ${slotId}`}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-sans font-semibold bg-[#8B1E24]/95 text-[#F8F5EE] hover:bg-[#8B1E24] transition-colors"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                {ui.removePhotoLabel}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-[#9A9184] bg-[#EFECE3]">
          <div className="aspect-[16/10] w-full border-b border-dashed border-[#9A9184] bg-[#F4F1E9] flex flex-col items-center justify-center p-5 text-center">
            <Camera className="w-7 h-7 text-[#6E665B] mb-2" aria-hidden="true" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#524B42]">
              {ui.photoPlaceholderBadge}
            </p>
            <p className="font-serif italic text-xs text-[#3A352E] max-w-md mt-1.5">{caption}</p>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 no-print">
              <button
                type="button"
                onClick={() => {
                  setImgFailed(false);
                  onOpenInsert(slotId, caption);
                }}
                aria-label={`${ui.insertPhotoLabel} (${slotId})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#161412] text-[#F8F5EE] hover:bg-[#332E29] transition-colors whitespace-nowrap"
              >
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                {ui.insertPhotoLabel}
              </button>
              {activeLang !== 'de' && (
                <a
                  href={`/de.html#slot-${slotId}`}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-sans font-medium text-[#161412] border border-[#9A9184] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
                >
                  {ui.goToGermanMasterLabel}
                </a>
              )}
            </div>
            <p className="font-sans text-[11px] text-[#6E665B] mt-2 no-print">{ui.masterSyncHint}</p>
          </div>

          {/* Exact English Nano Banana 3 prompt — disappears automatically once a photo is inserted */}
          <div
            id={`slot-${slotId}`}
            data-testid={`prompt-box-${slotId}`}
            className="p-3 bg-[#E9E4D8] text-left"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#524B42]">
                {ui.nanoBananaPromptLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyPrompt}
                aria-label={`${ui.copyPromptLabel} (${slotId})`}
                className="no-print inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-sans font-medium text-[#161412] border border-[#ADA596] bg-[#F8F5EE] hover:bg-white transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#185A37]" aria-hidden="true" />
                    {ui.copiedPromptLabel}
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    {ui.copyPromptLabel}
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-[#26221E] select-all">
              {promptText}
            </p>
          </div>
        </div>
      )}

      <figcaption className="mt-1.5 text-xs font-serif text-[#464038] leading-snug flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b border-[#DDD7C9] pb-1.5">
        <span className="italic">{caption}</span>
        <span className="font-sans text-[10px] tracking-[0.06em] text-[#6E665B] whitespace-nowrap">
          {ui.aiGeneratedCredit}
        </span>
      </figcaption>
    </figure>
  );
}
