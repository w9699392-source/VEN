import { useState } from 'react';
import { ArrowRight, Search, ShieldCheck, Globe2, Calculator } from 'lucide-react';
import { CurrencyCode, FilterState, Property, PropertyType, RoutePage } from '../types';
import { DESTINATIONS, HERO_IMAGE } from '../data/properties';
import { Translations } from '../lib/i18n';
import { PropertyCard } from '../components/PropertyCard';

interface HomeViewProps {
  properties: Property[];
  currency: CurrencyCode;
  t: Translations;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenProperty: (id: string) => void;
  onNavigate: (page: RoutePage) => void;
  onSearchToExplore: (patch: Partial<FilterState>) => void;
}

export function HomeView({
  properties,
  currency,
  t,
  savedIds,
  onToggleSave,
  onOpenProperty,
  onNavigate,
  onSearchToExplore,
}: HomeViewProps) {
  const [heroTab, setHeroTab] = useState<'all' | 'buy' | 'rent'>('all');
  const [query, setQuery] = useState('');
  const [propertyType, setPropertyType] = useState<'all' | PropertyType>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchToExplore({
      query: query.trim(),
      purpose: heroTab,
      type: propertyType,
      city: '',
    });
  };

  const featured = properties.filter((p) => p.status === 'active').slice(0, 6);

  return (
    <div className="w-full max-w-full">
      {/* Hero section */}
      <section className="relative w-full overflow-hidden bg-stone-950">
        <img
          src={HERO_IMAGE}
          alt="Waterfront luxury villa at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/65 to-stone-950/90" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-emerald-300 uppercase">
              {t.heroEyebrow}
            </p>
            <h1 className="font-display mt-3 text-[26px] leading-[1.18] font-bold text-white text-balance sm:text-4xl lg:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Search box with 2x2 mobile tab alignment */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 w-full max-w-4xl rounded-2xl border border-stone-200/20 bg-white/95 p-3 shadow-2xl backdrop-blur-md sm:mt-8 sm:p-4"
          >
            {/* 2x2 grid on mobile (<640px), single clean row on sm+ */}
            <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
              {(
                [
                  { id: 'all', label: t.tabAll },
                  { id: 'buy', label: t.tabBuy },
                  { id: 'rent', label: t.tabRent },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHeroTab(tab.id)}
                  className={`h-10 min-w-0 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap sm:h-9 sm:px-4 ${
                    heroTab === tab.id
                      ? 'bg-emerald-900 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  <span className="truncate">{tab.label}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => onNavigate('post')}
                className="h-10 min-w-0 cursor-pointer rounded-lg border border-emerald-800/30 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 whitespace-nowrap sm:ms-auto sm:h-9 sm:px-4"
              >
                <span className="truncate">+ {t.tabPost}</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <div className="relative min-w-0 sm:col-span-6">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="h-11 w-full rounded-lg border border-stone-200 bg-white ps-9 pe-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:outline-none"
                />
              </div>

              <select
                aria-label="Property type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as 'all' | PropertyType)}
                className="h-11 w-full min-w-0 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-800 focus:border-emerald-800 focus:outline-none sm:col-span-3"
              >
                <option value="all">{t.allTypes}</option>
                <option value="villa">Villa</option>
                <option value="penthouse">Penthouse</option>
                <option value="apartment">Apartment</option>
                <option value="townhouse">Townhouse</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
              </select>

              <button
                type="submit"
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:col-span-3"
              >
                <span>{t.searchButton}</span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              {t.featuredTitle}
            </h2>
            <p className="mt-1 text-sm text-stone-600">{t.featuredSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onSearchToExplore({ query: '', purpose: 'all', type: 'all', city: '' })}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:underline"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featured.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              currency={currency}
              t={t}
              isSaved={savedIds.includes(property.id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenProperty}
            />
          ))}
        </div>
      </section>

      {/* Key Markets */}
      <section className="border-y border-stone-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              {t.destinationsTitle}
            </h2>
            <p className="mt-1 text-sm text-stone-600">{t.destinationsSubtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {DESTINATIONS.map((dest) => {
              const count = properties.filter(
                (p) => p.city.toLowerCase() === dest.city.toLowerCase() && p.status === 'active'
              ).length;
              return (
                <button
                  key={dest.city}
                  type="button"
                  onClick={() =>
                    onSearchToExplore({ city: dest.city, query: '', purpose: 'all', type: 'all' })
                  }
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-stone-200 text-start focus-visible:outline-2 focus-visible:outline-emerald-800"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.city} real estate`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="font-display text-base font-bold text-white sm:text-lg">
                      {dest.city}
                    </p>
                    <p className="text-xs text-stone-200">
                      {dest.country} · <span className="tabular-nums">{count}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 max-w-2xl sm:mb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {t.trustTitle}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{t.trustSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-800" />
            <h3 className="mt-4 text-base font-bold text-stone-900">{t.trust1Title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{t.trust1Desc}</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
            <Globe2 className="h-6 w-6 text-emerald-800" />
            <h3 className="mt-4 text-base font-bold text-stone-900">{t.trust2Title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{t.trust2Desc}</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
            <Calculator className="h-6 w-6 text-emerald-800" />
            <h3 className="mt-4 text-base font-bold text-stone-900">{t.trust3Title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{t.trust3Desc}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
