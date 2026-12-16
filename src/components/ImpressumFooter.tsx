import { ArrowUp } from 'lucide-react';
import { LANGUAGES, type EditionUI, type LangCode } from '../data/types';
import { FlagIcon } from './FlagIcon';

interface ImpressumFooterProps {
  activeLang: LangCode;
  ui: EditionUI;
}

export function ImpressumFooter({ activeLang, ui }: ImpressumFooterProps) {
  return (
    <footer
      id="impressum"
      className="mt-12 pt-8 pb-10 border-t-[3px] border-[#161412] bg-[#EFECE3] px-5 sm:px-8 border-x border-b border-[#CBC4B6] break-inside-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-5 border-b border-[#161412]">
        <h2 className="font-display text-2xl font-bold text-[#161412]">{ui.impressumHeading}</h2>
        <a
          href="#top"
          className="no-print inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#524B42] hover:text-[#8B1E24] transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          {ui.backToTopLabel}
        </a>
      </div>

      {/* Mandatory AI Disclosure */}
      <div className="mb-6 p-4 bg-[#F8F5EE] border border-[#161412]">
        <p className="font-serif text-sm sm:text-[15px] font-semibold text-[#161412] leading-relaxed">
          {ui.impressumAiNotice}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-serif text-[#3A352E] leading-relaxed">
        <div>
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24] mb-2">
            {ui.impressumResponsibleLabel}
          </h3>
          <p className="text-[#524B42] mb-2">{ui.impressumLegalIntro}</p>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#161412] mb-1.5">
            {ui.editorInChiefLine}
          </p>
          <address className="not-italic font-semibold text-[#161412] space-y-0.5">
            <p>Stephan Schmidt</p>
            <p>Liebigstraße 29</p>
            <p>30163 Hannover</p>
            <p>Deutschland</p>
          </address>
          <p className="mt-2">
            <span className="font-sans uppercase tracking-[0.08em] text-[10px] text-[#6E665B] mr-1.5">
              {ui.impressumContactLabel}:
            </span>
            <a
              href="mailto:stephan@trindo.de"
              className="font-mono text-xs text-[#161412] underline underline-offset-2 hover:text-[#8B1E24]"
            >
              stephan@trindo.de
            </a>
          </p>
        </div>

        <div>
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24] mb-2">
            {ui.impressumDisclaimerTitle}
          </h3>
          <p>{ui.impressumDisclaimerText}</p>
        </div>

        <div>
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24] mb-2">
            {ui.impressumCopyrightTitle}
          </h3>
          <p>{ui.impressumCopyrightText}</p>
        </div>
      </div>

      {/* Linked Language Editions Strip */}
      <div className="mt-6 pt-4 border-t border-[#CBC4B6] flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-[#5C554B]">{ui.editionsLinkedNote}</span>
        <div className="no-print flex flex-wrap items-center gap-2">
          {LANGUAGES.map((lang) => (
            <a
              key={lang.code}
              href={lang.href}
              className={`inline-flex items-center gap-1 text-xs font-sans px-1.5 py-0.5 ${
                lang.code === activeLang
                  ? 'font-bold text-[#8B1E24] underline underline-offset-4'
                  : 'text-[#524B42] hover:text-[#161412]'
              }`}
            >
              <FlagIcon code={lang.code} className="w-3.5 h-2.5" />
              <span>{lang.code.toUpperCase()}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
