import { useState } from 'react';
import { BedDouble, Bath, Maximize2, MapPin, Upload } from 'lucide-react';
import {
  CurrencyCode,
  ListingPurpose,
  Property,
  PropertyType,
  UserProfile,
} from '../types';
import { PRESET_IMAGES } from '../data/properties';
import { CURRENCY_LIST, convertToUsd, formatMoney, formatSqm } from '../lib/currency';
import { Translations } from '../lib/i18n';

interface PostPropertyViewProps {
  currency: CurrencyCode;
  t: Translations;
  profile: UserProfile;
  onPublish: (property: Property) => void;
}

export function PostPropertyView({
  currency,
  t,
  profile,
  onPublish,
}: PostPropertyViewProps) {
  const [purpose, setPurpose] = useState<ListingPurpose>('buy');
  const [type, setType] = useState<PropertyType>('villa');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [inputCurrency, setInputCurrency] = useState<CurrencyCode>(currency);
  const [priceRaw, setPriceRaw] = useState('450000');
  const [rentPeriod, setRentPeriod] = useState<'month' | 'year'>('month');
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(3);
  const [areaSqft, setAreaSqft] = useState(2400);
  const [yearBuilt, setYearBuilt] = useState(2024);
  const [parking, setParking] = useState(2);
  const [furnished, setFurnished] = useState(false);
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [description, setDescription] = useState('');
  const [highlightsText, setHighlightsText] = useState(
    'Private garden courtyard\nModern kitchen with stone counters\nSolar-ready electrical system'
  );
  const [ownerName, setOwnerName] = useState(profile.name || '');
  const [ownerEmail, setOwnerEmail] = useState(profile.email || '');
  const [ownerPhone, setOwnerPhone] = useState(profile.phone || '');
  const [error, setError] = useState('');

  const priceNum = Number(priceRaw) || 0;
  const priceUsd = convertToUsd(priceNum, inputCurrency);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !city.trim() || !country.trim() || priceNum <= 0) {
      setError('Please complete title, city, country, and a valid price.');
      return;
    }
    const highlights = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProp: Property = {
      id: `user-${Date.now()}`,
      title: title.trim(),
      city: city.trim(),
      country: country.trim(),
      neighborhood: neighborhood.trim() || city.trim(),
      purpose,
      type,
      priceUsd,
      rentPeriod: purpose === 'rent' ? rentPeriod : undefined,
      bedrooms,
      bathrooms,
      areaSqft,
      yearBuilt,
      parking,
      furnished,
      verified: true,
      featured: true,
      status: 'active',
      image,
      description:
        description.trim() ||
        `Well-maintained ${type} located in ${neighborhood.trim() || city.trim()}, ${city.trim()}. Contact the owner directly for viewing schedules.`,
      highlights: highlights.length > 0 ? highlights : ['Direct owner listing'],
      ownerName: ownerName.trim() || 'Property Owner',
      ownerRole: 'Verified Owner',
      ownerEmail: ownerEmail.trim() || 'owner@vendoora.example',
      ownerPhone: ownerPhone.trim() || '+1 555 0100',
      createdAt: new Date().toISOString().slice(0, 10),
      isUserListing: true,
    };

    onPublish(newProp);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-7 max-w-2xl">
        <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          {t.postTitle}
        </h1>
        <p className="mt-1 text-sm text-stone-600">{t.postSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 lg:col-span-8"
        >
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-800">
              {error}
            </div>
          )}

          {/* Purpose & Type */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">Purpose</label>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-stone-100 p-1">
                {(['buy', 'rent'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPurpose(p)}
                    className={`h-9 cursor-pointer rounded-md text-xs font-semibold transition-colors ${
                      purpose === p
                        ? 'bg-emerald-900 text-white'
                        : 'text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {p === 'buy' ? t.forSale : t.forRent}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="post-type"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                Property type
              </label>
              <select
                id="post-type"
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
              >
                <option value="villa">Villa</option>
                <option value="penthouse">Penthouse</option>
                <option value="apartment">Apartment</option>
                <option value="townhouse">Townhouse</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
              </select>
            </div>
          </div>

          {/* Core Info */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="post-title"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                Listing title *
              </label>
              <input
                id="post-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Modern Limestone Courtyard Villa"
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="post-city"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  City *
                </label>
                <input
                  id="post-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Dubai"
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="post-country"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  Country *
                </label>
                <input
                  id="post-country"
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="UAE"
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="post-neighborhood"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  Neighborhood
                </label>
                <input
                  id="post-neighborhood"
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Palm Jumeirah"
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="post-currency"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                Currency
              </label>
              <select
                id="post-currency"
                value={inputCurrency}
                onChange={(e) => setInputCurrency(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="post-price"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                Price *
              </label>
              <input
                id="post-price"
                type="number"
                required
                min={1}
                value={priceRaw}
                onChange={(e) => setPriceRaw(e.target.value)}
                className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            {purpose === 'rent' && (
              <div>
                <label
                  htmlFor="post-period"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  Rent period
                </label>
                <select
                  id="post-period"
                  value={rentPeriod}
                  onChange={(e) => setRentPeriod(e.target.value as 'month' | 'year')}
                  className="h-11 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                >
                  <option value="month">Per month</option>
                  <option value="year">Per year</option>
                </select>
              </div>
            )}
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700">{t.beds}</label>
              <input
                type="number"
                min={0}
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700">{t.baths}</label>
              <input
                type="number"
                min={0}
                value={bathrooms}
                onChange={(e) => setBathrooms(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700">Area (sq ft)</label>
              <input
                type="number"
                min={100}
                value={areaSqft}
                onChange={(e) => setAreaSqft(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-stone-700">{t.yearBuilt}</label>
              <input
                type="number"
                min={1850}
                max={2030}
                value={yearBuilt}
                onChange={(e) => setYearBuilt(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-xs font-semibold text-stone-700">{t.parking}</label>
              <input
                type="number"
                min={0}
                value={parking}
                onChange={(e) => setParking(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-stone-700">
            <input
              type="checkbox"
              checked={furnished}
              onChange={(e) => setFurnished(e.target.checked)}
              className="h-4 w-4 rounded accent-emerald-800"
            />
            {t.furnished}
          </label>

          {/* Image picker */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-stone-700">Property photo</span>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100">
                <Upload className="h-3.5 w-3.5" />
                Upload photo
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {PRESET_IMAGES.map((item) => (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => setImage(item.url)}
                  className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                    image === item.url ? 'border-emerald-800' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Description & Highlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="post-desc"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                {t.description}
              </label>
              <textarea
                id="post-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe architectural details, light, neighborhood access..."
                className="w-full rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="post-highlights"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                {t.highlights} (one per line)
              </label>
              <textarea
                id="post-highlights"
                rows={4}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="w-full rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Owner Contact */}
          <div className="grid grid-cols-1 gap-4 border-t border-stone-100 pt-5 sm:grid-cols-3">
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Owner name"
              className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
            />
            <input
              type="email"
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              placeholder="Contact email"
              className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              value={ownerPhone}
              onChange={(e) => setOwnerPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="h-12 w-full cursor-pointer rounded-xl bg-emerald-900 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            {t.publishListing}
          </button>
        </form>

        {/* Live Preview */}
        <aside className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="mb-3 text-xs font-semibold tracking-wider text-stone-500 uppercase">
              Live preview
            </p>
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <img
                  src={image}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent" />
                <span className="absolute bottom-2.5 start-3 text-[11px] font-semibold text-white">
                  {purpose === 'rent' ? t.forRent : t.forSale}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs capitalize text-stone-500">{type}</p>
                <h3 className="font-display mt-1 line-clamp-1 text-lg font-semibold text-stone-900">
                  {title.trim() || 'Untitled Residence'}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                  <span className="truncate">
                    {neighborhood || 'District'}, {city || 'City'}, {country || 'Country'}
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-stone-100 pt-3 text-xs text-stone-600 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <BedDouble className="h-3.5 w-3.5 text-stone-400" />
                    {bedrooms} {t.beds}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Bath className="h-3.5 w-3.5 text-stone-400" />
                    {bathrooms} {t.baths}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Maximize2 className="h-3.5 w-3.5 text-stone-400" />
                    {formatSqm(areaSqft)} {t.sqm}
                  </span>
                </div>
                <p className="mt-3 text-lg font-bold text-stone-900 tabular-nums">
                  {formatMoney(priceUsd, currency)}
                  {purpose === 'rent' && (
                    <span className="ms-1 text-xs font-medium text-stone-500">
                      {rentPeriod === 'year' ? t.perYear : t.perMonth}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
