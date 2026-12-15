import { useEffect, useState } from 'react';
import { EDITIONS, resolveActiveLang } from './data/editions';
import {
  SHARED_MEDIA_STORAGE_KEY,
  SHARED_VIDEO_STORAGE_KEY,
  loadSharedMedia,
  saveSharedImage,
  saveSharedVideo,
} from './data/sharedMedia';
import { LANGUAGES, type MediaSlotId } from './data/types';
import { Masthead } from './components/Masthead';
import { FrontPageWeatherStrip } from './components/WeatherWidgets';
import { MarketsWidget } from './components/MarketsWidget';
import { EditorialCartoon } from './components/EditorialCartoon';
import { RubricSection } from './components/RubricSection';
import { ImpressumFooter } from './components/ImpressumFooter';
import { PhotoInsertModal } from './components/PhotoInsertModal';
import { buildStandaloneEditionHtml, triggerHtmlDownload } from './utils/htmlExporter';

export default function App() {
  const activeLang = resolveActiveLang();
  const edition = EDITIONS[activeLang];
  const { ui } = edition;

  const [sharedImages, setSharedImages] = useState<Partial<Record<MediaSlotId, string>>>(
    () => loadSharedMedia().images
  );
  const [sharedVideoUrl, setSharedVideoUrl] = useState<string>(() => loadSharedMedia().videoUrl);

  const [modalSlot, setModalSlot] = useState<{ slotId: MediaSlotId; caption: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Keep <title> and <html lang> synced with active language edition
  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === activeLang);
    document.title = edition.metaTitle;
    if (langMeta) {
      document.documentElement.lang = langMeta.htmlLang;
      document.documentElement.setAttribute('data-edition-lang', activeLang);
    }
  }, [activeLang, edition.metaTitle]);

  // Live sync across tabs/editions whenever images or video are updated in the German master edition
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === SHARED_MEDIA_STORAGE_KEY || e.key === SHARED_VIDEO_STORAGE_KEY || e.key === null) {
        const latest = loadSharedMedia();
        setSharedImages(latest.images);
        setSharedVideoUrl(latest.videoUrl);
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function flashStatus(msg: string) {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 3200);
  }

  function handleSavePhoto(slotId: MediaSlotId, imageUrl: string) {
    const updated = saveSharedImage(slotId, imageUrl);
    setSharedImages(updated);
    flashStatus('Foto gespeichert — in allen 7 Sprachausgaben aktiv.');
  }

  function handleRemovePhoto(slotId: MediaSlotId) {
    const updated = saveSharedImage(slotId, null);
    setSharedImages(updated);
    flashStatus('Foto entfernt — Nano-Banana-3-Prompt wieder sichtbar.');
  }

  function handleSaveVideo(url: string | null) {
    const updated = saveSharedVideo(url);
    setSharedVideoUrl(updated);
    flashStatus(updated ? 'Video eingebettet — in allen 7 Ausgaben aktiv.' : 'Video entfernt.');
  }

  function handlePrintPdf() {
    window.print();
  }

  function handleExportCurrentHtml() {
    const html = buildStandaloneEditionHtml(edition, sharedImages, sharedVideoUrl);
    triggerHtmlDownload(`thailand-aktuell-${activeLang}.html`, html);
    flashStatus(`Exportiert: thailand-aktuell-${activeLang}.html`);
  }

  function handleExportAllHtml() {
    LANGUAGES.forEach((lang, idx) => {
      window.setTimeout(() => {
        const html = buildStandaloneEditionHtml(EDITIONS[lang.code], sharedImages, sharedVideoUrl);
        triggerHtmlDownload(`thailand-aktuell-${lang.code}.html`, html);
      }, idx * 220);
    });
    flashStatus('Alle 7 verknüpften HTML-Ausgaben werden heruntergeladen…');
  }

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#161412]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <Masthead
          activeLang={activeLang}
          ui={ui}
          rubrics={edition.rubrics}
          onPrintPdf={handlePrintPdf}
          onExportCurrentHtml={handleExportCurrentHtml}
          onExportAllHtml={handleExportAllHtml}
        />

        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print mb-4 px-4 py-2 bg-[#161412] text-[#F8F5EE] font-sans text-xs flex items-center justify-between"
          >
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
              className="text-[#CBC4B6] hover:text-white ml-4 text-xs font-semibold"
            >
              OK
            </button>
          </div>
        )}

        {/* Front-Page Classic Regions Weather Overview */}
        <FrontPageWeatherStrip ui={ui} cities={edition.frontWeatherCities} />

        {/* Main Broadsheet Content: All 8 Strictly Structured Rubrics */}
        <main>
          {edition.rubrics.map((rubric, idx) => (
            <RubricSection
              key={rubric.id}
              rubric={rubric}
              activeLang={activeLang}
              ui={ui}
              sharedImages={sharedImages}
              sharedVideoUrl={sharedVideoUrl}
              onOpenInsertPhoto={(slotId, caption) => setModalSlot({ slotId, caption })}
              onRemovePhoto={handleRemovePhoto}
              onSaveVideo={handleSaveVideo}
              frontSidebar={
                idx === 0 ? (
                  <>
                    <MarketsWidget ui={ui} activeLang={activeLang} />
                    <EditorialCartoon ui={ui} />
                  </>
                ) : undefined
              }
            />
          ))}
        </main>

        {/* Legally Required Impressum & Linked Editions Footer */}
        <ImpressumFooter activeLang={activeLang} ui={ui} />
      </div>

      {/* Shared Photo Upload / URL Modal */}
      <PhotoInsertModal
        isOpen={Boolean(modalSlot)}
        slotId={modalSlot?.slotId ?? null}
        caption={modalSlot?.caption}
        currentUrl={modalSlot ? sharedImages[modalSlot.slotId] : undefined}
        ui={ui}
        onClose={() => setModalSlot(null)}
        onSave={handleSavePhoto}
      />
    </div>
  );
}
