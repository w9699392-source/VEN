import { CurrencyCode } from '../types';

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromUsd: number;
  flag: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: { code: 'USD', symbol: '$', label: 'US Dollar', rateFromUsd: 1, flag: 'US' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro', rateFromUsd: 0.92, flag: 'EU' },
  GBP: { code: 'GBP', symbol: '£', label: 'British Pound', rateFromUsd: 0.79, flag: 'GB' },
  AED: { code: 'AED', symbol: 'AED ', label: 'UAE Dirham', rateFromUsd: 3.67, flag: 'AE' },
  PKR: { code: 'PKR', symbol: 'PKR ', label: 'Pakistani Rupee', rateFromUsd: 278.5, flag: 'PK' },
  SAR: { code: 'SAR', symbol: 'SAR ', label: 'Saudi Riyal', rateFromUsd: 3.75, flag: 'SA' },
  CAD: { code: 'CAD', symbol: 'CA$', label: 'Canadian Dollar', rateFromUsd: 1.38, flag: 'CA' },
};

export const CURRENCY_LIST: CurrencyMeta[] = Object.values(CURRENCIES);

export function convertFromUsd(amountUsd: number, target: CurrencyCode): number {
  return amountUsd * CURRENCIES[target].rateFromUsd;
}

export function convertToUsd(amount: number, from: CurrencyCode): number {
  return amount / CURRENCIES[from].rateFromUsd;
}

export function formatMoney(amountUsd: number, currency: CurrencyCode, compact = false): string {
  const meta = CURRENCIES[currency];
  const converted = convertFromUsd(amountUsd, currency);

  if (compact) {
    if (converted >= 1_000_000_000) {
      return `${meta.symbol}${(converted / 1_000_000_000).toFixed(2)}B`;
    }
    if (converted >= 1_000_000) {
      return `${meta.symbol}${(converted / 1_000_000).toFixed(2)}M`;
    }
    if (converted >= 1_000) {
      return `${meta.symbol}${Math.round(converted / 1_000)}K`;
    }
  }

  return `${meta.symbol}${Math.round(converted).toLocaleString('en-US')}`;
}

export function formatRawMoney(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCIES[currency];
  return `${meta.symbol}${Math.round(amount).toLocaleString('en-US')}`;
}

export function formatSqm(areaSqft: number): string {
  return Math.round(areaSqft * 0.092903).toLocaleString('en-US');
}
