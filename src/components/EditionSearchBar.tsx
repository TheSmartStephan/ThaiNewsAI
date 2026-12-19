import { BookOpen, Moon, Search, Sun, X } from 'lucide-react';
import type { LangCode } from '../data/types';
import { READER_UI_LABELS } from '../utils/readerTools';
import {
  READING_FONT_SIZES,
  READING_PREFS_LABELS,
  READING_THEMES,
  type ReadingPreferences,
  type ReadingTheme,
} from '../utils/readingExperience';

interface EditionSearchBarProps {
  activeLang: LangCode;
  query: string;
  visibleCount: number;
  totalCount: number;
  onChange: (next: string) => void;
  readingPrefs: ReadingPreferences;
  onStepFontSize: (delta: -1 | 1) => void;
  onChangeTheme: (theme: ReadingTheme) => void;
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
}: EditionSearchBarProps) {
  const labels = READER_UI_LABELS[activeLang];
  const prefsLabels = READING_PREFS_LABELS[activeLang];
  const isFiltering = query.trim().length > 0;
  const isMinFont = readingPrefs.fontSize === READING_FONT_SIZES[0];
  const isMaxFont = readingPrefs.fontSize === READING_FONT_SIZES[READING_FONT_SIZES.length - 1];

  return (
    <div
      role="search"
      aria-label={labels.searchAriaLabel}
      className="no-print mb-5 border-y border-[#CBC4B6] bg-[#EFECE3]/70 px-3 sm:px-4 py-2.5 flex flex-wrap items-center gap-2.5 sm:gap-3"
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
        {isFiltering && (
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

      <div className="flex flex-wrap items-center gap-2 sm:gap-3 ml-auto">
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
            <span
              aria-hidden="true"
              className="w-px h-4 bg-[#CBC4B6]"
            />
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
  );
}
