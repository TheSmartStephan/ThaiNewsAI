import type { LangCode } from './types';

export interface MarketRow {
  symbol: string;
  label: string;
  value: string;
  change: string;
  direction: 'up' | 'down' | 'flat';
}

const LOCALIZED_MARKET_LABELS: Record<Exclude<LangCode, 'de'>, Record<string, string>> = {
  en: {
    SET: 'SET Index (Bangkok)',
    SET50: 'SET50 Blue Chips',
    'EUR/THB': '1 Euro',
    'USD/THB': '1 US Dollar',
    'CHF/THB': '1 Swiss Franc',
    'GBP/THB': '1 British Pound',
    'CNY/THB': '1 Chinese Yuan',
    'RUB/THB': '1 Russian Ruble',
    'GOLD TH': 'Thai Gold Bar (96.5% / 1 Baht)',
    'XAU/USD': 'Global Spot Gold (oz)',
    BRENT: 'Brent Crude Oil (bbl)',
    G95: 'Gasohol 95 (PTT / Bangchak)',
    G91: 'Gasohol 91',
    E20: 'Gasohol E20',
    DIESEL: 'Diesel B7 Standard',
  },
  th: {
    SET: 'ดัชนี SET (กรุงเทพฯ)',
    SET50: 'ดัชนี SET50 หุ้นใหญ่',
    'EUR/THB': '1 ยูโร',
    'USD/THB': '1 ดอลลาร์สหรัฐ',
    'CHF/THB': '1 ฟรังก์สวิส',
    'GBP/THB': '1 ปอนด์อังกฤษ',
    'CNY/THB': '1 หยวนจีน',
    'RUB/THB': '1 รูเบิลรัสเซีย',
    'GOLD TH': 'ทองคำแท่งไทย 96.5% (1 บาท)',
    'XAU/USD': 'ทองคำตลาดโลก (ออนซ์)',
    BRENT: 'น้ำมันดิบเบรนท์ (บาร์เรล)',
    G95: 'แก๊สโซฮอล์ 95 (PTT / บางจาก)',
    G91: 'แก๊สโซฮอล์ 91',
    E20: 'แก๊สโซฮอล์ E20',
    DIESEL: 'ดีเซล B7 มาตรฐาน',
  },
  ru: {
    SET: 'Индекс SET (Бангкок)',
    SET50: 'SET50 Голубые фишки',
    'EUR/THB': '1 Евро',
    'USD/THB': '1 Доллар США',
    'CHF/THB': '1 Швейцарский франк',
    'GBP/THB': '1 Британский фунт',
    'CNY/THB': '1 Китайский юань',
    'RUB/THB': '1 Российский рубль',
    'GOLD TH': 'Тайское золото (96,5% / 1 бат)',
    'XAU/USD': 'Мировое золото (унция)',
    BRENT: 'Нефть Brent (баррель)',
    G95: 'Gasohol 95 (PTT / Bangchak)',
    G91: 'Gasohol 91',
    E20: 'Gasohol E20',
    DIESEL: 'Дизель B7 Стандарт',
  },
  zh: {
    SET: 'SET指数（曼谷）',
    SET50: 'SET50 蓝筹股',
    'EUR/THB': '1 欧元',
    'USD/THB': '1 美元',
    'CHF/THB': '1 瑞士法郎',
    'GBP/THB': '1 英镑',
    'CNY/THB': '1 人民币',
    'RUB/THB': '1 俄罗斯卢布',
    'GOLD TH': '泰国金条（96.5% / 1铢）',
    'XAU/USD': '国际现货黄金（盎司）',
    BRENT: '布伦特原油（桶）',
    G95: '95号乙醇汽油 (PTT / Bangchak)',
    G91: '91号乙醇汽油',
    E20: 'E20 乙醇汽油',
    DIESEL: 'B7 标准柴油',
  },
  fr: {
    SET: 'Indice SET (Bangkok)',
    SET50: 'SET50 Valeurs vedettes',
    'EUR/THB': '1 Euro',
    'USD/THB': '1 Dollar américain',
    'CHF/THB': '1 Franc suisse',
    'GBP/THB': '1 Livre sterling',
    'CNY/THB': '1 Yuan chinois',
    'RUB/THB': '1 Rouble russe',
    'GOLD TH': 'Lingot d’or thaï (96,5 % / 1 baht)',
    'XAU/USD': 'Or mondial (once)',
    BRENT: 'Pétrole Brent (baril)',
    G95: 'Gasohol 95 (PTT / Bangchak)',
    G91: 'Gasohol 91',
    E20: 'Gasohol E20',
    DIESEL: 'Diesel B7 Standard',
  },
  es: {
    SET: 'Índice SET (Bangkok)',
    SET50: 'SET50 Principales valores',
    'EUR/THB': '1 Euro',
    'USD/THB': '1 Dólar estadounidense',
    'CHF/THB': '1 Franco suizo',
    'GBP/THB': '1 Libra esterlina',
    'CNY/THB': '1 Yuan chino',
    'RUB/THB': '1 Rublo ruso',
    'GOLD TH': 'Lingote de oro tailandés (96,5% / 1 baht)',
    'XAU/USD': 'Oro mundial (onza)',
    BRENT: 'Crudo Brent (barril)',
    G95: 'Gasohol 95 (PTT / Bangchak)',
    G91: 'Gasohol 91',
    E20: 'Gasohol E20',
    DIESEL: 'Diésel B7 Estándar',
  },
};

export function getLocalizedMarketLabel(row: MarketRow, lang: LangCode): string {
  if (lang === 'de') return row.label;
  return LOCALIZED_MARKET_LABELS[lang]?.[row.symbol] ?? row.label;
}

export const THAI_MARKET_DATA = {
  asOfDate: '16.12.2026',
  stocks: [
    { symbol: 'SET', label: 'SET Index (Bangkok)', value: '1.441,49', change: '-8,94 (-0,62 %)', direction: 'down' as const },
    { symbol: 'SET50', label: 'SET50 Blue Chips', value: '982,32', change: '-6,37 (-0,64 %)', direction: 'down' as const },
  ],
  fx: [
    { symbol: 'EUR/THB', label: '1 Euro', value: '36,45 ฿', change: '-0,08 %', direction: 'down' as const },
    { symbol: 'USD/THB', label: '1 US-Dollar', value: '34,01 ฿', change: '-0,12 %', direction: 'down' as const },
    { symbol: 'CHF/THB', label: '1 Schweizer Franken', value: '39,31 ฿', change: '-0,10 %', direction: 'down' as const },
    { symbol: 'GBP/THB', label: '1 Britisches Pfund', value: '43,54 ฿', change: '-0,14 %', direction: 'down' as const },
    { symbol: 'CNY/THB', label: '1 Chinesischer Yuan', value: '5,07 ฿', change: '-0,20 %', direction: 'down' as const },
    { symbol: 'RUB/THB', label: '1 Russischer Rubel', value: '0,41 ฿', change: '0,00 %', direction: 'flat' as const },
  ],
  commodities: [
    { symbol: 'GOLD TH', label: 'Thai-Goldbarren (96,5 % / 1 Baht)', value: '59.400 ฿', change: '-250 ฿', direction: 'down' as const },
    { symbol: 'XAU/USD', label: 'Weltmarkt Gold (Unze)', value: '3.686,00 $', change: '-0,41 %', direction: 'down' as const },
    { symbol: 'BRENT', label: 'Rohöl Benchmark (Barrel)', value: '84,65 $', change: '+2,15 %', direction: 'up' as const },
  ],
  fuel: [
    { symbol: 'G95', label: 'Gasohol 95 (PTT / Bangchak)', value: '38,19 ฿/L', change: '0,00 ฿', direction: 'flat' as const },
    { symbol: 'G91', label: 'Gasohol 91', value: '37,82 ฿/L', change: '0,00 ฿', direction: 'flat' as const },
    { symbol: 'E20', label: 'Gasohol E20', value: '29,60 ฿/L', change: '0,00 ฿', direction: 'flat' as const },
    { symbol: 'DIESEL', label: 'Diesel B7 Standard', value: '38,64 ฿/L', change: '0,00 ฿', direction: 'flat' as const },
  ],
};
