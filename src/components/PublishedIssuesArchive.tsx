import {
  ARCHIVE_LABELS,
  getLocalizedIssueSummary,
  isCurrentPublishedIssue,
  resolveArchiveOverviewHref,
  resolveIssueHref,
  type PublishedIssueEntry,
} from '../data/archiveCatalog';
import { CURRENT_ISSUE_NUMBER, CURRENT_ISSUE_SLUG } from '../data/sharedMedia';
import { LANGUAGES, type LangCode } from '../data/types';
import { FlagIcon } from './FlagIcon';

interface PublishedIssuesArchiveProps {
  activeLang: LangCode;
  issues: PublishedIssueEntry[];
}

export function PublishedIssuesArchive({ activeLang, issues }: PublishedIssuesArchiveProps) {
  const labels = ARCHIVE_LABELS[activeLang];
  if (issues.length === 0) return null;

  return (
    <section
      id="archiv"
      aria-labelledby="archiv-heading"
      className="mt-12 pt-6 border-t-[3px] border-[#161412] break-inside-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-5 border-b border-[#161412]">
        <div>
          <h2 id="archiv-heading" className="font-display text-2xl sm:text-[28px] font-bold text-[#161412] leading-tight">
            {labels.heading}
          </h2>
          <p className="font-serif italic text-xs sm:text-[13px] text-[#524B42] mt-1">
            {labels.subheading}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#524B42]">
            {labels.issueCountLabel(issues.length)}
          </span>
          <a
            href={resolveArchiveOverviewHref('spa')}
            className="no-print font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#8B1E24] hover:text-[#161412] underline underline-offset-4 transition-colors"
          >
            {labels.allArchiveLink} →
          </a>
        </div>
      </div>

      <div className="divide-y divide-[#CBC4B6] border border-[#CBC4B6] bg-[#EFECE3]/60">
        {issues.map((issue) => {
          const summary = getLocalizedIssueSummary(issue, activeLang);
          const isCurrent = isCurrentPublishedIssue(issue, CURRENT_ISSUE_NUMBER);
          const availableLangs = LANGUAGES.filter((l) => issue.languages.includes(l.code));
          const primaryLang: LangCode = issue.languages.includes(activeLang)
            ? activeLang
            : (availableLangs[0]?.code ?? 'de');
          const primaryHref = resolveIssueHref(issue.slug, primaryLang, 'spa', CURRENT_ISSUE_SLUG);

          return (
            <article key={issue.slug} className="px-4 sm:px-6 py-4 sm:py-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8B1E24]">
                    {summary.issueLabel}
                  </span>
                  <span className="text-[#ADA596]" aria-hidden="true">·</span>
                  <span className="font-mono text-xs text-[#524B42]">
                    {summary.dateLine}
                  </span>
                </div>
                {isCurrent && (
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-[#F8F5EE] bg-[#8B1E24] px-2 py-0.5">
                    {labels.currentBadge}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#161412] mb-3">
                <a
                  href={primaryHref}
                  className="hover:text-[#8B1E24] hover:underline underline-offset-4 transition-colors"
                >
                  {summary.leadHeadline}
                </a>
              </h3>

              <div className="no-print flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6E665B] mr-1">
                  {labels.languagesLabel}:
                </span>
                {availableLangs.map((lang) => {
                  const isActiveLang = lang.code === activeLang;
                  const href = resolveIssueHref(issue.slug, lang.code, 'spa', CURRENT_ISSUE_SLUG);
                  return (
                    <a
                      key={lang.code}
                      href={href}
                      hrefLang={lang.htmlLang}
                      aria-current={isCurrent && isActiveLang ? 'page' : undefined}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-sans border transition-colors ${
                        isActiveLang
                          ? 'border-[#8B1E24] bg-[#F8F5EE] text-[#161412] font-bold shadow-[inset_0_-2px_0_#8B1E24]'
                          : 'border-[#CBC4B6] bg-[#F8F5EE] text-[#3A352E] hover:border-[#161412] hover:bg-[#161412] hover:text-[#F8F5EE]'
                      }`}
                    >
                      <FlagIcon code={lang.code} className="w-4 h-2.5 shrink-0" />
                      <span>{lang.nativeLabel}</span>
                    </a>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
