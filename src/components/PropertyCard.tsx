import { useState } from 'react';
import { BedDouble, Bath, Maximize2, MapPin, Heart, Building2, Check } from 'lucide-react';
import { CurrencyCode, Property } from '../types';
import { formatMoney, formatSqm } from '../lib/currency';
import { Translations } from '../lib/i18n';

interface PropertyCardProps {
  property: Property;
  currency: CurrencyCode;
  t: Translations;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpen: (id: string) => void;
  layout?: 'grid' | 'list';
}

export function PropertyCard({
  property,
  currency,
  t,
  isSaved,
  onToggleSave,
  onOpen,
  layout = 'grid',
}: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);

  const formattedPrice = formatMoney(property.priceUsd, currency);
  const priceSuffix =
    property.purpose === 'rent' ? (property.rentPeriod === 'year' ? t.perYear : t.perMonth) : '';

  const isList = layout === 'list';

  return (
    <article
      className={`group flex min-w-0 max-w-full flex-col overflow-hidden rounded-xl border border-stone-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        isList ? 'sm:flex-row' : ''
      }`}
    >
      {/* Image */}
      <button
        type="button"
        onClick={() => onOpen(property.id)}
        className={`relative block shrink-0 cursor-pointer overflow-hidden bg-stone-100 text-start focus-visible:outline-2 focus-visible:outline-emerald-800 ${
          isList ? 'aspect-[16/10] w-full sm:aspect-auto sm:w-72' : 'aspect-[16/10] w-full'
        }`}
      >
        {!imgError ? (
          <img
            src={property.image}
            alt={property.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-stone-100 text-stone-400">
            <Building2 className="h-7 w-7" />
            <span className="px-4 text-center text-xs font-medium text-stone-500">{property.city}</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute bottom-2.5 start-3 text-[11px] font-semibold tracking-wide text-white drop-shadow-sm">
          {property.purpose === 'rent' ? t.forRent : t.forSale}
        </span>
      </button>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2 min-w-0">
          <div className="flex min-w-0 items-center gap-1.5 text-xs text-stone-500">
            <span className="truncate capitalize">{property.type}</span>
            {property.verified && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex shrink-0 items-center gap-1 text-emerald-800">
                  <Check className="h-3 w-3" />
                  {t.verified}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            aria-label={isSaved ? t.saved : t.saveProperty}
            onClick={() => onToggleSave(property.id)}
            className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
              isSaved
                ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpen(property.id)}
          className="cursor-pointer text-start focus-visible:outline-2 focus-visible:outline-emerald-800"
        >
          <h3 className="font-display line-clamp-1 text-lg font-semibold text-stone-900 transition-colors group-hover:text-emerald-800">
            {property.title}
          </h3>
        </button>

        <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-stone-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-400" />
          <span className="truncate">
            {property.neighborhood}, {property.city}, {property.country}
          </span>
        </p>

        {isList && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
            {property.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-stone-100 pt-3 text-xs text-stone-600">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <BedDouble className="h-3.5 w-3.5 text-stone-400" />
            {property.bedrooms} {t.beds}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Bath className="h-3.5 w-3.5 text-stone-400" />
            {property.bathrooms} {t.baths}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Maximize2 className="h-3.5 w-3.5 text-stone-400" />
            {formatSqm(property.areaSqft)} {t.sqm}
          </span>
        </div>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-3">
          <div className="min-w-0 truncate tabular-nums">
            <span className="text-lg font-bold text-stone-900">{formattedPrice}</span>
            {priceSuffix && (
              <span className="ms-1 text-xs font-medium text-stone-500">{priceSuffix}</span>
            )}
          </div>
          {property.status !== 'active' && (
            <span className="shrink-0 text-xs font-semibold capitalize text-stone-500">
              {property.status}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
