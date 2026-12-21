import { useEffect, useState } from 'react';
import { Bookmark, BookOpen, Clock, Filter, MapPin, Moon, Search, Sun, Trash2, X } from 'lucide-react';
import type { LangCode } from '../data/types';
import { BOOKMARK_UI_LABELS } from '../utils/bookmarks';
import { READER_UI_LABELS } from '../utils/readerTools';
import {
  READING_FONT_SIZES,
  READING_PREFS_LABELS,
  READING_THEMES,
  type ReadingPreferences,
  type ReadingTheme,
} from '../utils/readingExperience';
import { THAILAND_MAP_UI_LABELS, type ThailandMapRegionSummary } from '../utils/thailandMap';
import { ThailandMapDrawer } from './ThailandMapDrawer';

export interface BookmarkedArticleItem {
  id: string;
  anchorId: string;
  headline: string;
  rubricTitle: string;
  readingMinutes: number;
}

interface EditionSearchBarProps {
  activeLang: LangCode;
  query: string;
  visibleCount: number;
  totalCount: number;
  onChange: (next: string) => void;
  readingPrefs: ReadingPreferences;
  onStepFontSize: (delta: -1 | 1) => void;
  onChangeTheme: (theme: ReadingTheme) => void;
  bookmarkedArticles: BookmarkedArticleItem[];
  bookmarksOnly: boolean;
  onToggleBookmarksOnly: () => void;
  onRemoveBookmark: (articleId: string) => void;
  onClearBookmarks: () => void;
  mapRegions: ThailandMapRegionSummary[];
  mapOpen: boolean;
  onToggleMap: () => void;
  onCloseMap: () => void;
  onJumpToAnchor?: (anchorId: string) => void;
}

function ThemeIcon({ theme }: { theme: ReadingTheme }) {
  switch (theme) {
    case 'paper':
      return <Sun className="w-3 h-3 shrink-0" aria-hidden="true" />;
    case 'sepia':
      return <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />;
    case 'dark':
      return <Moon className="w-3 h-3 shrink-0" aria-hidden="true" />;
  }
}

export function EditionSearchBar({
  activeLang,
  query,
  visibleCount,
  totalCount,
  onChange,
  readingPrefs,
  onStepFontSize,
  onChangeTheme,
  bookmarkedArticles,
  bookmarksOnly,
  onToggleBookmarksOnly,
  onRemoveBookmark,
  onClearBookmarks,
  mapRegions,
  mapOpen,
  onToggleMap,
  onCloseMap,
  onJumpToAnchor,
}: EditionSearchBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const labels = READER_UI_LABELS[activeLang];
  const prefsLabels = READING_PREFS_LABELS[activeLang];
  const bookmarkLabels = BOOKMARK_UI_LABELS[activeLang];
  const mapLabels = THAILAND_MAP_UI_LABELS[activeLang];
  const isFiltering = query.trim().length > 0 || bookmarksOnly;
  const isMinFont = readingPrefs.fontSize === READING_FONT_SIZES[0];
  const isMaxFont = readingPrefs.fontSize === READING_FONT_SIZES[READING_FONT_SIZES.length - 1];
  const savedCount = bookmarkedArticles.length;

  useEffect(() => {
    if (mapOpen) {
      setDrawerOpen(false);
    }
  }, [mapOpen]);

  return (
    <div className="no-print mb-5">
      <div
        role="search"
        aria-label={labels.searchAriaLabel}
        className="border-y border-[#CBC4B6] bg-[#EFECE3]/70 px-3 sm:px-4 py-2.5 flex flex-wrap items-center gap-2.5 sm:gap-3"
      >
        <div className="relative flex-1 min-w-[200px] flex items-center bg-[#F8F5EE] border border-[#CBC4B6] focus-within:border-[#161412] transition-colors">
          <Search
            className="w-4 h-4 text-[#6E665B] ml-2.5 shrink-0 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                e.preventDefault();
                onChange('');
              }
            }}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchAriaLabel}
            data-testid="edition-search-input"
            className="w-full bg-transparent px-2.5 py-1.5 text-sm font-sans text-[#161412] placeholder:text-[#787064] focus:outline-none"
          />
          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label={labels.clearSearchLabel}
              data-testid="edition-search-clear"
              className="mr-1.5 p-1 text-[#5C554B] hover:text-[#8B1E24] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 ml-auto">
          <span
            aria-live="polite"
            data-testid="edition-search-count"
            className={`font-mono text-xs whitespace-nowrap ${
              isFiltering ? 'font-bold text-[#8B1E24]' : 'text-[#524B42]'
            }`}
          >
            {labels.matchCountLabel(visibleCount, totalCount)}
          </span>

          <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
            |
          </span>

          {/* Interactive Thailand Map Toggle */}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onToggleMap();
            }}
            aria-expanded={mapOpen}
            aria-controls="thailand-map-drawer"
            data-testid="map-drawer-toggle"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mapOpen
                ? 'border-[#161412] bg-[#161412] text-[#F8F5EE]'
                : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:bg-[#EFECE3]'
            }`}
          >
            <MapPin className="w-3 h-3 shrink-0 text-[#8B1E24]" aria-hidden="true" />
            <span>{mapLabels.toolbarButtonLabel}</span>
          </button>

          {/* Reading List (Bookmarks) Drawer Toggle + Saved-Only Filter */}
          <div className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]">
            <button
              type="button"
              onClick={() => {
                if (!drawerOpen && mapOpen) {
                  onCloseMap();
                }
                setDrawerOpen((prev) => !prev);
              }}
              aria-expanded={drawerOpen}
              aria-controls="bookmarks-drawer-panel"
              aria-label={bookmarkLabels.drawerToggleAria(savedCount, drawerOpen)}
              data-testid="bookmarks-drawer-toggle"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                drawerOpen
                  ? 'bg-[#161412] text-[#F8F5EE]'
                  : 'text-[#161412] hover:bg-[#EFECE3]'
              }`}
            >
              <Bookmark
                className="w-3 h-3 shrink-0"
                fill={savedCount > 0 ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{bookmarkLabels.drawerToggleLabel}</span>
              <span
                data-testid="bookmarks-count-badge"
                className={`font-mono text-[10.5px] px-1 py-0.25 border leading-none ${
                  drawerOpen
                    ? 'border-[#CBC4B6] text-[#F8F5EE]'
                    : savedCount > 0
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                      : 'border-[#CBC4B6] text-[#524B42]'
                }`}
              >
                {savedCount}
              </span>
            </button>
            <button
              type="button"
              onClick={onToggleBookmarksOnly}
              aria-pressed={bookmarksOnly}
              data-testid="bookmarks-filter-toggle"
              className={`inline-flex items-center gap-1 px-2 py-1 border-l border-[#CBC4B6] text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                bookmarksOnly
                  ? 'bg-[#8B1E24] text-[#F8F5EE]'
                  : 'text-[#3A352E] hover:bg-[#EFECE3]'
              }`}
            >
              <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{bookmarkLabels.filterOnlyLabel}</span>
            </button>
          </div>

          <span aria-hidden="true" className="hidden sm:inline text-[#CBC4B6]">
            |
          </span>

          <div
            role="group"
            aria-label={prefsLabels.toolbarAriaLabel}
            data-testid="reading-prefs-bar"
            className="flex flex-wrap items-center gap-1.5"
          >
            {/* Font size stepper: A- / A+ */}
            <div
              role="group"
              aria-label={prefsLabels.fontSizeGroupLabel}
              className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]"
            >
              <button
                type="button"
                onClick={() => onStepFontSize(-1)}
                disabled={isMinFont}
                aria-label={prefsLabels.decreaseFontLabel}
                data-testid="font-size-decrease"
                className="px-2 py-1 text-xs font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                A−
              </button>
              <span aria-hidden="true" className="w-px h-4 bg-[#CBC4B6]" />
              <button
                type="button"
                onClick={() => onStepFontSize(1)}
                disabled={isMaxFont}
                aria-label={prefsLabels.increaseFontLabel}
                data-testid="font-size-increase"
                className="px-2 py-1 text-xs font-serif font-bold text-[#161412] hover:bg-[#EFECE3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Reading color mode: Paper / Sepia / Dark */}
            <div
              role="group"
              aria-label={prefsLabels.themeGroupLabel}
              className="inline-flex items-center border border-[#CBC4B6] bg-[#F8F5EE]"
            >
              {READING_THEMES.map((theme, idx) => {
                const active = readingPrefs.theme === theme;
                return (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => onChangeTheme(theme)}
                    aria-pressed={active}
                    data-testid={`theme-btn-${theme}`}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                      idx > 0 ? 'border-l border-[#CBC4B6]' : ''
                    } ${
                      active
                        ? 'bg-[#8B1E24] text-[#F8F5EE]'
                        : 'text-[#3A352E] hover:bg-[#EFECE3]'
                    }`}
                  >
                    <ThemeIcon theme={theme} />
                    <span>{prefsLabels.themeLabels[theme]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Broadsheet Reading List Drawer */}
      {drawerOpen && (
        <section
          id="bookmarks-drawer-panel"
          aria-label={bookmarkLabels.drawerHeading}
          data-testid="bookmarks-drawer-panel"
          className="border-x border-b border-[#CBC4B6] bg-[#F4F1E9] px-3 sm:px-5 py-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#CBC4B6]">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#161412]">
                {bookmarkLabels.drawerHeading}
              </h2>
              <span className="font-mono text-[11px] text-[#524B42]">
                ({bookmarkLabels.savedCountLabel(savedCount)})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {savedCount > 0 && (
                <>
                  <button
                    type="button"
                    onClick={onToggleBookmarksOnly}
                    data-testid="bookmarks-drawer-filter-btn"
                    className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11px] font-sans font-semibold transition-colors cursor-pointer ${
                      bookmarksOnly
                        ? 'border-[#8B1E24] bg-[#8B1E24] text-[#F8F5EE]'
                        : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#161412] hover:border-[#8B1E24] hover:text-[#8B1E24]'
                    }`}
                  >
                    <Filter className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>
                      {bookmarksOnly ? bookmarkLabels.showAllLabel : bookmarkLabels.filterOnlyLabel}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onClearBookmarks}
                    data-testid="bookmarks-clear-all"
                    className="inline-flex items-center gap-1 px-2 py-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#524B42] hover:border-[#8B1E24] hover:text-[#8B1E24] text-[11px] font-sans font-semibold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{bookmarkLabels.clearAllLabel}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={bookmarkLabels.closeDrawerLabel}
                data-testid="bookmarks-drawer-close"
                className="p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:text-[#161412] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {savedCount === 0 ? (
            <p
              data-testid="bookmarks-drawer-empty"
              className="py-3 font-serif text-sm text-[#524B42]"
            >
              {bookmarkLabels.emptyDrawerText}
            </p>
          ) : (
            <ul
              data-testid="bookmarks-drawer-list"
              className="mt-2.5 divide-y divide-[#DDD7C9] max-h-[260px] overflow-y-auto pr-1"
            >
              {bookmarkedArticles.map((item) => (
                <li
                  key={item.id}
                  data-testid={`bookmark-drawer-item-${item.id}`}
                  className="py-2 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-sans">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#8B1E24]">
                        {item.rubricTitle}
                      </span>
                      <span aria-hidden="true" className="text-[#CBC4B6]">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#524B42]">
                        <Clock className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                        {labels.readingTimeLabel(item.readingMinutes)}
                      </span>
                    </div>
                    <a
                      href={`#${item.anchorId}`}
                      onClick={() => setDrawerOpen(false)}
                      className="block mt-0.5 font-display text-sm sm:text-[15px] font-bold text-[#161412] hover:text-[#8B1E24] leading-snug transition-colors"
                    >
                      {item.headline}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(item.id)}
                    aria-label={`${bookmarkLabels.removeLabel}: ${item.headline}`}
                    data-testid={`bookmark-drawer-remove-${item.id}`}
                    className="shrink-0 mt-0.5 p-1 border border-[#CBC4B6] bg-[#F8F5EE] text-[#524B42] hover:border-[#8B1E24] hover:text-[#8B1E24] transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Collapsible Interactive Thailand Map Drawer */}
      {mapOpen && (
        <ThailandMapDrawer
          activeLang={activeLang}
          regions={mapRegions}
          onClose={onCloseMap}
          onJumpToAnchor={onJumpToAnchor}
        />
      )}
    </div>
  );
}
