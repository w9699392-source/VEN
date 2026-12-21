import { useMemo, useState } from 'react';
import { ArrowLeftRight, Calculator, TrendingUp } from 'lucide-react';
import { CurrencyCode } from '../types';
import { CURRENCIES, CURRENCY_LIST, convertToUsd, formatMoney } from '../lib/currency';
import { Translations } from '../lib/i18n';

interface ToolsViewProps {
  currency: CurrencyCode;
  t: Translations;
}

export function ToolsView({ currency, t }: ToolsViewProps) {
  const [tab, setTab] = useState<'mortgage' | 'yield' | 'currency'>('mortgage');

  // Mortgage state (stored in USD internally)
  const [homePriceUsd, setHomePriceUsd] = useState(650000);
  const [downPct, setDownPct] = useState(20);
  const [annualRate, setAnnualRate] = useState(6.25);
  const [termYears, setTermYears] = useState(25);

  const mortgage = useMemo(() => {
    const downAmount = homePriceUsd * (downPct / 100);
    const principal = Math.max(0, homePriceUsd - downAmount);
    const monthlyRate = annualRate / 100 / 12;
    const n = termYears * 12;
    const monthlyPayment =
      monthlyRate === 0
        ? principal / n
        : (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
          (Math.pow(1 + monthlyRate, n) - 1);
    const totalPaid = monthlyPayment * n;
    const totalInterest = Math.max(0, totalPaid - principal);
    const principalShare = totalPaid > 0 ? (principal / totalPaid) * 100 : 100;
    return { downAmount, principal, monthlyPayment, totalPaid, totalInterest, principalShare };
  }, [homePriceUsd, downPct, annualRate, termYears]);

  // Rental Yield state
  const [purchaseUsd, setPurchaseUsd] = useState(500000);
  const [monthlyRentUsd, setMonthlyRentUsd] = useState(3400);
  const [annualCostsUsd, setAnnualCostsUsd] = useState(6200);
  const [occupancyPct, setOccupancyPct] = useState(92);

  const rental = useMemo(() => {
    const grossAnnual = monthlyRentUsd * 12 * (occupancyPct / 100);
    const netAnnual = grossAnnual - annualCostsUsd;
    const grossYield = purchaseUsd > 0 ? (grossAnnual / purchaseUsd) * 100 : 0;
    const netYield = purchaseUsd > 0 ? (netAnnual / purchaseUsd) * 100 : 0;
    const paybackYears = netAnnual > 0 ? purchaseUsd / netAnnual : 0;
    return { grossAnnual, netAnnual, grossYield, netYield, paybackYears };
  }, [purchaseUsd, monthlyRentUsd, annualCostsUsd, occupancyPct]);

  // Currency converter state
  const [convAmount, setConvAmount] = useState('100000');
  const [fromCurr, setFromCurr] = useState<CurrencyCode>(currency);
  const [toCurr, setToCurr] = useState<CurrencyCode>(currency === 'USD' ? 'AED' : 'USD');

  const convUsd = convertToUsd(Number(convAmount) || 0, fromCurr);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          {t.toolsTitle}
        </h1>
        <p className="mt-1 text-sm text-stone-600">{t.toolsSubtitle}</p>
      </div>

      {/* Tool Tabs */}
      <div className="mb-6 grid grid-cols-1 gap-1.5 rounded-xl border border-stone-200 bg-white p-1.5 sm:grid-cols-3">
        {(
          [
            { id: 'mortgage', label: t.mortgageCalc, icon: Calculator },
            { id: 'yield', label: t.yieldCalc, icon: TrendingUp },
            { id: 'currency', label: t.currencyConv, icon: ArrowLeftRight },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors sm:text-sm ${
                tab === item.id
                  ? 'bg-emerald-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mortgage */}
      {tab === 'mortgage' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 md:col-span-7">
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold text-stone-700">
                <span>Property price ({currency})</span>
                <span className="tabular-nums">{formatMoney(homePriceUsd, currency)}</span>
              </div>
              <input
                type="number"
                min={10000}
                value={Math.round(homePriceUsd * CURRENCIES[currency].rateFromUsd)}
                onChange={(e) => setHomePriceUsd(convertToUsd(Number(e.target.value) || 0, currency))}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold text-stone-700">
                <span>Down payment</span>
                <span className="tabular-nums">
                  {downPct}% ({formatMoney(mortgage.downAmount, currency)})
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={75}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="w-full accent-emerald-800"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                  Interest rate (% / yr)
                </label>
                <input
                  type="number"
                  min={0}
                  max={25}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                  Loan term (years)
                </label>
                <select
                  value={termYears}
                  onChange={(e) => setTermYears(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium focus:border-emerald-800 focus:bg-white focus:outline-none"
                >
                  {[10, 15, 20, 25, 30].map((y) => (
                    <option key={y} value={y}>
                      {y} years
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-emerald-950 p-5 text-white sm:p-6 md:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                Estimated monthly payment
              </p>
              <p className="font-display mt-2 text-3xl font-bold tabular-nums sm:text-4xl">
                {formatMoney(mortgage.monthlyPayment, currency)}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-emerald-900">
                <div
                  className="bg-emerald-400 transition-all duration-300"
                  style={{ width: `${mortgage.principalShare}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-stone-300 tabular-nums">
                <span>Principal {Math.round(mortgage.principalShare)}%</span>
                <span>Interest {Math.round(100 - mortgage.principalShare)}%</span>
              </div>
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-emerald-900 pt-4 text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-stone-300">Loan amount</dt>
                <dd className="font-semibold">{formatMoney(mortgage.principal, currency)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-300">Total interest</dt>
                <dd className="font-semibold">{formatMoney(mortgage.totalInterest, currency)}</dd>
              </div>
              <div className="flex justify-between border-t border-emerald-900 pt-2">
                <dt className="text-stone-200 font-semibold">Total repaid</dt>
                <dd className="font-bold text-emerald-300">{formatMoney(mortgage.totalPaid, currency)}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Yield */}
      {tab === 'yield' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 md:col-span-7">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                Purchase price ({currency})
              </label>
              <input
                type="number"
                min={1000}
                value={Math.round(purchaseUsd * CURRENCIES[currency].rateFromUsd)}
                onChange={(e) => setPurchaseUsd(convertToUsd(Number(e.target.value) || 0, currency))}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                  Monthly rent ({currency})
                </label>
                <input
                  type="number"
                  min={0}
                  value={Math.round(monthlyRentUsd * CURRENCIES[currency].rateFromUsd)}
                  onChange={(e) =>
                    setMonthlyRentUsd(convertToUsd(Number(e.target.value) || 0, currency))
                  }
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                  Annual maintenance & tax ({currency})
                </label>
                <input
                  type="number"
                  min={0}
                  value={Math.round(annualCostsUsd * CURRENCIES[currency].rateFromUsd)}
                  onChange={(e) =>
                    setAnnualCostsUsd(convertToUsd(Number(e.target.value) || 0, currency))
                  }
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold text-stone-700">
                <span>Expected occupancy</span>
                <span className="tabular-nums">{occupancyPct}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={occupancyPct}
                onChange={(e) => setOccupancyPct(Number(e.target.value))}
                className="w-full accent-emerald-800"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 md:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-stone-500">Gross yield</p>
                <p className="font-display mt-1 text-2xl font-bold text-stone-900 tabular-nums sm:text-3xl">
                  {rental.grossYield.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-500">Net yield</p>
                <p className="font-display mt-1 text-2xl font-bold text-emerald-900 tabular-nums sm:text-3xl">
                  {rental.netYield.toFixed(2)}%
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-stone-100 pt-4 text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-stone-600">Gross annual rent</dt>
                <dd className="font-semibold text-stone-900">
                  {formatMoney(rental.grossAnnual, currency)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-600">Net annual cash flow</dt>
                <dd className="font-semibold text-emerald-900">
                  {formatMoney(rental.netAnnual, currency)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-600">Est. payback period</dt>
                <dd className="font-semibold text-stone-900">
                  {rental.paybackYears > 0 ? `${rental.paybackYears.toFixed(1)} yrs` : '—'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Currency Converter */}
      {tab === 'currency' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">Amount</label>
              <input
                type="number"
                min={0}
                value={convAmount}
                onChange={(e) => setConvAmount(e.target.value)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-semibold tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">From</label>
              <select
                value={fromCurr}
                onChange={(e) => setFromCurr(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium focus:border-emerald-800 focus:bg-white focus:outline-none"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center sm:col-span-1">
              <button
                type="button"
                aria-label="Swap currencies"
                onClick={() => {
                  setFromCurr(toCurr);
                  setToCurr(fromCurr);
                }}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            <div className="sm:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">To</label>
              <select
                value={toCurr}
                onChange={(e) => setToCurr(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium focus:border-emerald-800 focus:bg-white focus:outline-none"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-emerald-50 p-5">
            <p className="text-xs font-semibold text-emerald-900 uppercase">Converted total</p>
            <p className="font-display mt-1 text-2xl font-bold text-emerald-950 tabular-nums sm:text-3xl">
              {formatMoney(convUsd, toCurr)}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {CURRENCY_LIST.map((item) => (
              <div
                key={item.code}
                className="rounded-xl border border-stone-200 bg-stone-50 p-3 tabular-nums"
              >
                <p className="text-xs font-semibold text-stone-500">
                  {item.code} · {item.label}
                </p>
                <p className="mt-1 text-sm font-bold text-stone-900">
                  {formatMoney(convUsd, item.code)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-stone-500">
            Indicative mid-market reference rates for property budget comparisons.
          </p>
        </div>
      )}
    </div>
  );
}
