import { getLocalizedMarketLabel, THAI_MARKET_DATA, type MarketRow } from '../data/marketWeather';
import type { EditionUI, LangCode } from '../data/types';

interface MarketsWidgetProps {
  ui: EditionUI;
  activeLang: LangCode;
}

function DirectionBadge({ row }: { row: MarketRow }) {
  const arrow = row.direction === 'up' ? '▲' : row.direction === 'down' ? '▼' : '–';
  const tone =
    row.direction === 'up'
      ? 'text-[#185A37]'
      : row.direction === 'down'
      ? 'text-[#8B1E24]'
      : 'text-[#5C554B]';

  return (
    <span className={`font-mono text-[11px] tabular-nums whitespace-nowrap ${tone}`}>
      <span aria-hidden="true" className="mr-0.5">
        {arrow}
      </span>
      {row.change}
    </span>
  );
}

function MarketTableSection({
  title,
  rows,
  activeLang,
}: {
  title: string;
  rows: MarketRow[];
  activeLang: LangCode;
}) {
  return (
    <div className="pt-3 first:pt-0">
      <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#524B42] pb-1.5 border-b border-[#CBC4B6]">
        {title}
      </h4>
      <dl className="divide-y divide-[#DDD7C9]">
        {rows.map((row) => (
          <div key={row.symbol} className="py-1.5 flex items-baseline justify-between gap-2 text-xs">
            <dt className="text-[#26221E] leading-snug">
              <span className="font-mono font-semibold text-[11px] text-[#524B42] mr-1.5">{row.symbol}</span>
              <span className="font-serif">{getLocalizedMarketLabel(row, activeLang)}</span>
            </dt>
            <dd className="text-right shrink-0 flex flex-col items-end">
              <span className="font-mono font-semibold text-[#161412] tabular-nums">{row.value}</span>
              <DirectionBadge row={row} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MarketsWidget({ ui, activeLang }: MarketsWidgetProps) {
  return (
    <aside
      aria-label={ui.marketsHeading}
      className="bg-[#EFECE3] border border-[#CBC4B6] p-4 sm:p-5 break-inside-avoid"
    >
      <div className="border-b-2 border-[#161412] pb-2 mb-3">
        <h3 className="font-display text-lg font-bold text-[#161412] leading-tight">
          {ui.marketsHeading}
        </h3>
        <p className="font-mono text-[11px] text-[#5C554B] mt-1">{ui.marketsSubheading}</p>
      </div>

      <div className="space-y-3">
        <MarketTableSection title={ui.stockSectionLabel} rows={THAI_MARKET_DATA.stocks} activeLang={activeLang} />
        <MarketTableSection title={ui.fxSectionLabel} rows={THAI_MARKET_DATA.fx} activeLang={activeLang} />
        <MarketTableSection title={ui.commoditiesSectionLabel} rows={THAI_MARKET_DATA.commodities} activeLang={activeLang} />
        <MarketTableSection title={ui.fuelSectionLabel} rows={THAI_MARKET_DATA.fuel} activeLang={activeLang} />
      </div>
    </aside>
  );
}
