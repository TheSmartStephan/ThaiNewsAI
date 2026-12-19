import { Search, X } from 'lucide-react';
import type { LangCode } from '../data/types';
import { READER_UI_LABELS } from '../utils/readerTools';

interface EditionSearchBarProps {
  activeLang: LangCode;
  query: string;
  visibleCount: number;
  totalCount: number;
  onChange: (next: string) => void;
}

export function EditionSearchBar({
  activeLang,
  query,
  visibleCount,
  totalCount,
  onChange,
}: EditionSearchBarProps) {
  const labels = READER_UI_LABELS[activeLang];
  const isFiltering = query.trim().length > 0;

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
            className="mr-1.5 p-1 text-[#5C554B] hover:text-[#8B1E24] transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <span
          aria-live="polite"
          data-testid="edition-search-count"
          className={`font-mono text-xs whitespace-nowrap ${
            isFiltering ? 'font-bold text-[#8B1E24]' : 'text-[#524B42]'
          }`}
        >
          {labels.matchCountLabel(visibleCount, totalCount)}
        </span>
      </div>
    </div>
  );
}
