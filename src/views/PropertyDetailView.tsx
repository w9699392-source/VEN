import { useState } from 'react';
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Car,
  Check,
  Heart,
  MapPin,
  Share2,
  Mail,
  Phone,
  Building2,
} from 'lucide-react';
import { CurrencyCode, Inquiry, Property } from '../types';
import { formatMoney, formatSqm } from '../lib/currency';
import { Translations } from '../lib/i18n';
import { PropertyCard } from '../components/PropertyCard';

interface PropertyDetailViewProps {
  property: Property;
  relatedProperties: Property[];
  currency: CurrencyCode;
  t: Translations;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onBack: () => void;
  onOpenProperty: (id: string) => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => void;
  onNotify: (msg: string) => void;
  savedIds: string[];
}

export function PropertyDetailView({
  property,
  relatedProperties,
  currency,
  t,
  isSaved,
  onToggleSave,
  onBack,
  onOpenProperty,
  onSubmitInquiry,
  onNotify,
  savedIds,
}: PropertyDetailViewProps) {
  const [imgError, setImgError] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState(
    `Hello ${property.ownerName}, I am interested in "${property.title}" in ${property.city}. Please share availability.`
  );
  const [sent, setSent] = useState(false);

  const formattedPrice = formatMoney(property.priceUsd, currency);
  const suffix =
    property.purpose === 'rent' ? (property.rentPeriod === 'year' ? t.perYear : t.perMonth) : '';

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?property=${property.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      onNotify(t.linkCopied);
    } catch {
      onNotify(t.linkCopied);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim()) return;
    onSubmitInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      senderPhone: senderPhone.trim(),
      preferredDate: preferredDate || undefined,
      message: message.trim(),
    });
    setSent(true);
    onNotify(t.inquirySent);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Breadcrumb bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-emerald-900"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t.backToExplore}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleSave(property.id)}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
              isSaved
                ? 'border-rose-200 bg-rose-50 text-rose-700'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? t.saved : t.saveProperty}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            <Share2 className="h-3.5 w-3.5" />
            {t.share}
          </button>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-stone-100">
            {!imgError ? (
              <img
                src={property.image}
                alt={property.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-stone-400">
                <Building2 className="h-10 w-10" />
                <span className="text-sm">{property.title}</span>
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
              <span>{property.purpose === 'rent' ? t.forRent : t.forSale}</span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{property.type}</span>
              {property.verified && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                    {t.verified}
                  </span>
                </>
              )}
            </div>

            <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
              <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                {property.title}
              </h1>
              <div className="shrink-0 tabular-nums">
                <span className="text-2xl font-bold text-emerald-900">{formattedPrice}</span>
                {suffix && <span className="ms-1 text-sm text-stone-500">{suffix}</span>}
              </div>
            </div>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-600">
              <MapPin className="h-4 w-4 shrink-0 text-stone-400" />
              {property.neighborhood}, {property.city}, {property.country}
            </p>
          </div>

          {/* Specs Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-stone-500">
                <BedDouble className="h-3.5 w-3.5" />
                {t.beds}
              </p>
              <p className="mt-1 text-sm font-bold text-stone-900 tabular-nums">{property.bedrooms}</p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-stone-500">
                <Bath className="h-3.5 w-3.5" />
                {t.baths}
              </p>
              <p className="mt-1 text-sm font-bold text-stone-900 tabular-nums">
                {property.bathrooms}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-stone-500">
                <Maximize2 className="h-3.5 w-3.5" />
                {t.sqm}
              </p>
              <p className="mt-1 text-sm font-bold text-stone-900 tabular-nums">
                {formatSqm(property.areaSqft)}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-stone-500">
                <Calendar className="h-3.5 w-3.5" />
                {t.yearBuilt}
              </p>
              <p className="mt-1 text-sm font-bold text-stone-900 tabular-nums">
                {property.yearBuilt}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-stone-500">
                <Car className="h-3.5 w-3.5" />
                {t.parking}
              </p>
              <p className="mt-1 text-sm font-bold text-stone-900 tabular-nums">{property.parking}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-stone-500">Interior</p>
              <p className="mt-1 text-sm font-bold text-stone-900">
                {property.furnished ? t.furnished : t.unfurnished}
              </p>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="font-display text-xl font-bold text-stone-900">{t.description}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-700 sm:text-base">
              {property.description}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="font-display text-xl font-bold text-stone-900">{t.highlights}</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {property.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-lg border border-stone-200 bg-white p-3 text-sm text-stone-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Contact Owner Sidebar */}
        <aside className="min-w-0 lg:col-span-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-bold text-stone-900">{t.contactOwner}</h2>
            <div className="mt-3 border-b border-stone-100 pb-4">
              <p className="text-sm font-bold text-stone-900">{property.ownerName}</p>
              <p className="text-xs text-stone-500">{property.ownerRole}</p>
              <div className="mt-2.5 space-y-1 text-xs text-stone-600">
                <p className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                  <span className="truncate">{property.ownerEmail}</span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                  <span>{property.ownerPhone}</span>
                </p>
              </div>
            </div>

            {sent ? (
              <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-center">
                <Check className="mx-auto h-6 w-6 text-emerald-800" />
                <p className="mt-2 text-sm font-semibold text-emerald-950">{t.inquirySent}</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-3 cursor-pointer text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Full name"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="Phone / WhatsApp (optional)"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
                <div>
                  <label
                    htmlFor="viewing-date"
                    className="mb-1 block text-[11px] font-semibold text-stone-500"
                  >
                    Preferred viewing date (optional)
                  </label>
                  <input
                    id="viewing-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-11 w-full cursor-pointer rounded-lg bg-emerald-900 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  {t.sendInquiry}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* Similar Properties */}
      {relatedProperties.length > 0 && (
        <section className="mt-14 border-t border-stone-200 pt-10">
          <h2 className="font-display mb-6 text-2xl font-bold text-stone-900">{t.relatedTitle}</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProperties.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                currency={currency}
                t={t}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={onToggleSave}
                onOpen={onOpenProperty}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
