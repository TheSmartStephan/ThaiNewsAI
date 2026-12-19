import { LANGUAGES, type ArticleData, type EditionUI, type LangCode, type MediaSlotId, type RubricSectionData } from '../data/types';
import { CURRENT_ISSUE_ISO_DATE, getArticleSeo } from '../utils/articleSeo';
import { ArticlePhotoSlot } from './ArticlePhotoSlot';
import { RubricWeatherBox } from './WeatherWidgets';
import { VideoPlaceholder } from './VideoPlaceholder';

interface RubricSectionProps {
  rubric: RubricSectionData;
  activeLang: LangCode;
  ui: EditionUI;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  sharedVideoUrl: string;
  isLiveReadOnly?: boolean;
  mediaHydrated?: boolean;
  allowExternalMedia?: boolean;
  onAllowExternalMedia?: () => void;
  onOpenCookieSettings?: () => void;
  onOpenInsertPhoto: (slotId: MediaSlotId, caption: string) => void;
  onRemovePhoto: (slotId: MediaSlotId) => void;
  onSaveVideo: (url: string | null) => void;
  onUploadLocalVideo?: (file: File) => Promise<{ ok: boolean; error?: string }>;
  /** Full-width 3-column markets banner (rendered between Row 1 and Row 2 on THAILAND ÜBERREGIONAL) */
  marketsBanner?: React.ReactNode;
  /** Editorial cartoon paired beside the 2-column video box in a balanced 3-column strip */
  cartoonFeature?: React.ReactNode;
}

function ArticleCard({
  article,
  rubricTitle,
  activeLang,
  ui,
  sharedImages,
  isLiveReadOnly,
  mediaHydrated,
  onOpenInsertPhoto,
  onRemovePhoto,
}: {
  article: ArticleData;
  rubricTitle: string;
  activeLang: LangCode;
  ui: EditionUI;
  sharedImages: Partial<Record<MediaSlotId, string>>;
  isLiveReadOnly: boolean;
  mediaHydrated: boolean;
  onOpenInsertPhoto: (slotId: MediaSlotId, caption: string) => void;
  onRemovePhoto: (slotId: MediaSlotId) => void;
}) {
  const isFeature = Boolean(article.spanTwoColumns);
  const seo = getArticleSeo(article, rubricTitle, activeLang);
  const htmlLang = LANGUAGES.find((l) => l.code === activeLang)?.htmlLang ?? activeLang;

  return (
    <article
      id={seo.anchorId}
      itemScope
      itemType="https://schema.org/NewsArticle"
      data-meta-title={seo.metaTitle}
      data-meta-description={seo.metaDescription}
      className={`pb-6 mb-2 border-b border-[#CBC4B6] lg:border-b-0 ${
        isFeature ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <meta itemProp="headline" content={seo.metaTitle} />
      <meta itemProp="description" content={seo.metaDescription} />
      <meta itemProp="articleSection" content={rubricTitle} />
      <meta itemProp="inLanguage" content={htmlLang} />
      <meta itemProp="datePublished" content={CURRENT_ISSUE_ISO_DATE} />
      <meta itemProp="author" content={article.byline} />

      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-sans text-[#6E665B] mb-1.5">
        <span className="font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">{article.kicker}</span>
        <span aria-hidden="true">·</span>
        <span>{article.location}</span>
        <span aria-hidden="true">·</span>
        <span>{article.byline}</span>
      </div>

      <h3
        itemProp="name"
        className={`font-display font-bold text-[#161412] leading-[1.15] text-balance ${
          isFeature ? 'text-2xl sm:text-3xl lg:text-[2rem]' : 'text-xl sm:text-[1.35rem]'
        }`}
      >
        {article.headline}
      </h3>

      {article.subheadline && (
        <p className="font-serif italic text-base text-[#3A352E] leading-snug mt-2">
          {article.subheadline}
        </p>
      )}

      {article.photoSlotId && (
        <ArticlePhotoSlot
          slotId={article.photoSlotId}
          caption={article.photoCaption || article.headline}
          imageUrl={sharedImages[article.photoSlotId]}
          activeLang={activeLang}
          ui={ui}
          isLiveReadOnly={isLiveReadOnly}
          mediaHydrated={mediaHydrated}
          onOpenInsert={onOpenInsertPhoto}
          onRemoveImage={onRemovePhoto}
        />
      )}

      {article.pullQuote && (
        <blockquote className="my-4 py-3 border-y border-[#161412] text-center px-3">
          <p className="font-display italic text-lg sm:text-xl text-[#161412] leading-snug">
            {article.pullQuote}
          </p>
        </blockquote>
      )}

      <div
        itemProp="articleBody"
        className={`mt-3 font-serif text-[15px] leading-[1.68] text-[#1E1B18] space-y-3 text-justify hyphens-auto ${
          isFeature ? 'md:columns-2 md:gap-7 md:[column-rule:1px_solid_#D6D0C4]' : ''
        }`}
      >
        {article.paragraphs.map((para, idx) => (
          <p
            key={idx}
            className={
              isFeature && idx === 0
                ? 'first-letter:float-left first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.82] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[#161412]'
                : ''
            }
          >
            {idx === 0 && (
              <span className="font-sans font-bold uppercase tracking-[0.06em] text-xs text-[#161412] mr-1.5">
                {article.location} —
              </span>
            )}
            {para}
          </p>
        ))}
      </div>
    </article>
  );
}

export function RubricSection({
  rubric,
  activeLang,
  ui,
  sharedImages,
  sharedVideoUrl,
  isLiveReadOnly = false,
  mediaHydrated = true,
  allowExternalMedia = false,
  onAllowExternalMedia,
  onOpenCookieSettings,
  onOpenInsertPhoto,
  onRemovePhoto,
  onSaveVideo,
  onUploadLocalVideo,
  marketsBanner,
  cartoonFeature,
}: RubricSectionProps) {
  const [leadArticle, secondArticle, ...bottomArticles] = rubric.articles;
  const showVideoBlock = Boolean(
    rubric.includeVideoPlaceholder && (!isLiveReadOnly || Boolean(sharedVideoUrl.trim()))
  );

  return (
    <section
      id={rubric.id}
      aria-labelledby={`heading-${rubric.id}`}
      className="pt-8 pb-6 border-t-[3px] border-[#161412] scroll-mt-6"
    >
      {/* Rubric Banner Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-4 border-b border-[#161412]">
        <div>
          <h2
            id={`heading-${rubric.id}`}
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161412]"
          >
            {rubric.title}
          </h2>
          <p className="font-serif italic text-sm text-[#524B42] mt-0.5">{rubric.subtitle}</p>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#524B42]">
          {rubric.editionPage}
        </span>
      </div>

      {/* Per-Rubric 3-Day Regional Weather Box */}
      <RubricWeatherBox weather={rubric.weather} forecastLabel={ui.forecastLabel} />

      {/* Top Row: Lead 2-Column Feature + 2nd Article (always fills 3 columns evenly) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-0 lg:divide-x lg:divide-[#CBC4B6]">
        {leadArticle && (
          <div className="lg:col-span-2 lg:pr-7">
            <ArticleCard
              article={leadArticle}
              rubricTitle={rubric.title}
              activeLang={activeLang}
              ui={ui}
              sharedImages={sharedImages}
              isLiveReadOnly={isLiveReadOnly}
              mediaHydrated={mediaHydrated}
              onOpenInsertPhoto={onOpenInsertPhoto}
              onRemovePhoto={onRemovePhoto}
            />
          </div>
        )}

        <div className="lg:col-span-1 lg:pl-7">
          {secondArticle && (
            <ArticleCard
              article={secondArticle}
              rubricTitle={rubric.title}
              activeLang={activeLang}
              ui={ui}
              sharedImages={sharedImages}
              isLiveReadOnly={isLiveReadOnly}
              mediaHydrated={mediaHydrated}
              onOpenInsertPhoto={onOpenInsertPhoto}
              onRemovePhoto={onRemovePhoto}
            />
          )}
        </div>
      </div>

      {/* Full-Width 3-Column Markets Banner (THAILAND ÜBERREGIONAL) */}
      {marketsBanner}

      {/* Remaining Articles in Clean 3-Column Broadsheet Grid with Vertical Column Dividers */}
      <div className="mt-7 pt-7 border-t border-[#CBC4B6] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-x-0 lg:gap-y-7">
        {bottomArticles.map((article, index) => {
          const colPos = index % 3;
          return (
            <div
              key={article.id}
              className={`${colPos > 0 ? 'lg:pl-6 lg:border-l lg:border-[#CBC4B6]' : ''} ${
                colPos < 2 ? 'lg:pr-6' : ''
              } ${index >= 3 ? 'lg:pt-7 lg:border-t lg:border-[#CBC4B6]' : ''}`}
            >
              <ArticleCard
                article={article}
                rubricTitle={rubric.title}
                activeLang={activeLang}
                ui={ui}
                sharedImages={sharedImages}
                isLiveReadOnly={isLiveReadOnly}
                mediaHydrated={mediaHydrated}
                onOpenInsertPhoto={onOpenInsertPhoto}
                onRemovePhoto={onRemovePhoto}
              />
            </div>
          );
        })}
      </div>

      {/* Balanced 3-Column Media & Satire Row: Video (2 cols) + Editorial Cartoon (1 col) */}
      {(showVideoBlock || cartoonFeature) && (
        <div
          className={`mt-7 pt-7 border-t border-[#CBC4B6] ${
            showVideoBlock
              ? 'grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch'
              : 'flex justify-center'
          }`}
        >
          {showVideoBlock && (
            <div className={cartoonFeature ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <VideoPlaceholder
                activeLang={activeLang}
                ui={ui}
                videoUrl={sharedVideoUrl}
                isLiveReadOnly={isLiveReadOnly}
                allowExternalMedia={allowExternalMedia}
                onAllowExternalMedia={onAllowExternalMedia}
                onOpenCookieSettings={onOpenCookieSettings}
                onSaveVideo={onSaveVideo}
                onUploadLocalVideo={onUploadLocalVideo}
              />
            </div>
          )}
          {cartoonFeature && (
            <div className={showVideoBlock ? 'lg:col-span-1' : 'max-w-[560px] w-full'}>
              {cartoonFeature}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
