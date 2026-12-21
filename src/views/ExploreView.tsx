import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { CurrencyCode, FilterState, Property, PropertyType } from '../types';
import { convertToUsd, CURRENCIES } from '../lib/currency';
import { Translations } from '../lib/i18n';
import { PropertyCard } from '../components/PropertyCard';

interface ExploreViewProps {
  properties: Property[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  currency: CurrencyCode;
  t: Translations;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenProperty: (id: string) => void;
}

export function ExploreView({
  properties,
  filters,
  setFilters,
  currency,
  t,
  savedIds,
  onToggleSave,
  onOpenProperty,
}: ExploreViewProps) {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const cities = useMemo(() => {
    const unique = new Set(properties.map((p) => p.city));
    return Array.from(unique).sort();
  }, [properties]);

  const filtered = useMemo(() => {
    const q = filters.query.toLowerCase().trim();
    return properties
      .filter((p) => {
        if (filters.purpose !== 'all' && p.purpose !== filters.purpose) return false;
        if (filters.type !== 'all' && p.type !== filters.type) return false;
        if (filters.city && p.city.toLowerCase() !== filters.city.toLowerCase()) return false;
        if (filters.minBeds > 0 && p.bedrooms < filters.minBeds) return false;
        if (filters.maxPriceUsd !== null && p.priceUsd > filters.maxPriceUsd) return false;
        if (q) {
          const hay = `${p.title} ${p.city} ${p.country} ${p.neighborhood} ${p.type}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'priceAsc') return a.priceUsd - b.priceUsd;
        if (filters.sortBy === 'priceDesc') return b.priceUsd - a.priceUsd;
        if (filters.sortBy === 'areaDesc') return b.areaSqft - a.areaSqft;
        if (filters.sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      });
  }, [properties, filters]);

  const resetAll = () => {
    setFilters({
      query: '',
      purpose: 'all',
      type: 'all',
      minBeds: 0,
      maxPriceUsd: null,
      city: '',
      sortBy: 'featured',
    });
  };

  const maxBudgetDisplay =
    filters.maxPriceUsd !== null
      ? Math.round(filters.maxPriceUsd * CURRENCIES[currency].rateFromUsd)
      : '';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {t.exploreTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">{t.exploreSubtitle}</p>
        </div>
        <p className="shrink-0 text-sm font-semibold text-stone-700 tabular-nums">
          {filtered.length} {t.resultsCount}
        </p>
      </div>

      {/* Top Search & Controls */}
      <div className="mb-6 rounded-xl border border-stone-200 bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
              placeholder={t.searchPlaceholder}
              className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 ps-9 pe-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Purpose Segmented Toggle */}
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'buy', label: t.forSale.replace('For ', '') },
                  { id: 'rent', label: t.forRent.replace('For ', '') },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFilters((f) => ({ ...f, purpose: p.id }))}
                  className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    filters.purpose === p.id
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50 lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {t.filters}
            </button>

            <div className="ms-auto flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 p-1">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setLayout('grid')}
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                  layout === 'grid' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-500'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setLayout('list')}
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                  layout === 'list' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-500'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Extended filters (always visible on lg+, toggle on mobile) */}
        <div
          className={`mt-3 grid-cols-1 gap-3 border-t border-stone-100 pt-3 sm:grid-cols-2 lg:grid lg:grid-cols-5 ${
            showMobileFilters ? 'grid' : 'hidden'
          }`}
        >
          <select
            aria-label="City filter"
            value={filters.city}
            onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
            className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="">All cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Type filter"
            value={filters.type}
            onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as 'all' | PropertyType }))}
            className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value="all">{t.allTypes}</option>
            <option value="villa">Villa</option>
            <option value="penthouse">Penthouse</option>
            <option value="apartment">Apartment</option>
            <option value="townhouse">Townhouse</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>

          <select
            aria-label="Bedrooms filter"
            value={filters.minBeds}
            onChange={(e) => setFilters((f) => ({ ...f, minBeds: Number(e.target.value) }))}
            className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
          >
            <option value={0}>Any beds</option>
            <option value={2}>2+ {t.beds}</option>
            <option value={3}>3+ {t.beds}</option>
            <option value={4}>4+ {t.beds}</option>
            <option value={5}>5+ {t.beds}</option>
          </select>

          <input
            type="number"
            min={0}
            aria-label={`Max price in ${currency}`}
            placeholder={`Max (${currency})`}
            value={maxBudgetDisplay}
            onChange={(e) => {
              const raw = e.target.value;
              setFilters((f) => ({
                ...f,
                maxPriceUsd: raw === '' ? null : convertToUsd(Number(raw), currency),
              }));
            }}
            className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-800 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none"
          />

          <div className="flex items-center gap-2">
            <select
              aria-label="Sort by"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))
              }
              className="h-10 min-w-0 flex-1 rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="priceAsc">{t.sortPriceAsc}</option>
              <option value="priceDesc">{t.sortPriceDesc}</option>
              <option value="areaDesc">{t.sortAreaDesc}</option>
              <option value="newest">{t.sortNewest}</option>
            </select>

            <button
              type="button"
              onClick={resetAll}
              title={t.resetFilters}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
          <p className="font-display text-xl font-semibold text-stone-900">{t.noResultsTitle}</p>
          <p className="mt-1.5 text-sm text-stone-600">{t.noResultsDesc}</p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : (
        <div
          className={
            layout === 'grid'
              ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6'
              : 'flex flex-col gap-4'
          }
        >
          {filtered.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              currency={currency}
              t={t}
              layout={layout}
              isSaved={savedIds.includes(property.id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenProperty}
            />
          ))}
        </div>
      )}
    </div>
  );
}
