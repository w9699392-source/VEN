import { useState } from 'react';
import { Trash2, ExternalLink } from 'lucide-react';
import {
  CurrencyCode,
  Inquiry,
  Language,
  Property,
  PropertyStatus,
  UserProfile,
} from '../types';
import { CURRENCY_LIST, formatMoney } from '../lib/currency';
import { Translations } from '../lib/i18n';
import { PropertyCard } from '../components/PropertyCard';

interface AccountViewProps {
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  properties: Property[];
  savedIds: string[];
  inquiries: Inquiry[];
  currency: CurrencyCode;
  onChangeCurrency: (curr: CurrencyCode) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: Translations;
  onOpenProperty: (id: string) => void;
  onToggleSave: (id: string) => void;
  onUpdateStatus: (id: string, status: PropertyStatus) => void;
  onDeleteListing: (id: string) => void;
  onGoPost: () => void;
}

export function AccountView({
  profile,
  onUpdateProfile,
  properties,
  savedIds,
  inquiries,
  currency,
  onChangeCurrency,
  language,
  onChangeLanguage,
  t,
  onOpenProperty,
  onToggleSave,
  onUpdateStatus,
  onDeleteListing,
  onGoPost,
}: AccountViewProps) {
  const [tab, setTab] = useState<'listings' | 'saved' | 'inquiries' | 'prefs'>('listings');
  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [phoneInput, setPhoneInput] = useState(profile.phone);
  const [roleInput, setRoleInput] = useState<UserProfile['role']>(profile.role);

  const myListings = properties.filter((p) => p.isUserListing);
  const savedProperties = properties.filter((p) => savedIds.includes(p.id));

  const saveProfileForm = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: nameInput.trim() || 'Guest User',
      email: emailInput.trim() || 'guest@vendoora.example',
      phone: phoneInput.trim(),
      role: roleInput,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {t.accountTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">{t.accountSubtitle}</p>
        </div>
        <div className="text-xs text-stone-600 sm:text-end">
          <p className="font-semibold text-stone-900">{profile.name}</p>
          <p>{profile.role}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="no-scrollbar mb-6 flex gap-1.5 overflow-x-auto border-b border-stone-200 pb-2">
        {(
          [
            { id: 'listings', label: `${t.myListings} (${myListings.length})` },
            { id: 'saved', label: `${t.savedProperties} (${savedProperties.length})` },
            { id: 'inquiries', label: `${t.inquiriesTab} (${inquiries.length})` },
            { id: 'prefs', label: t.preferencesTab },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`h-9 shrink-0 cursor-pointer rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
              tab === item.id
                ? 'bg-emerald-900 text-white'
                : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* My Listings */}
      {tab === 'listings' && (
        <div>
          {myListings.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-semibold text-stone-900">
                No published listings yet
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Publish a property to manage its availability and pricing here.
              </p>
              <button
                type="button"
                onClick={onGoPost}
                className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                + {t.navPostFull}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {myListings.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <img
                      src={p.image}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="h-16 w-20 shrink-0 rounded-lg object-cover sm:h-20 sm:w-28"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-base font-bold text-stone-900">
                        {p.title}
                      </h3>
                      <p className="truncate text-xs text-stone-500">
                        {p.city}, {p.country}
                      </p>
                      <p className="mt-1 text-sm font-bold text-emerald-900 tabular-nums">
                        {formatMoney(p.priceUsd, currency)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                    <select
                      aria-label="Listing status"
                      value={p.status}
                      onChange={(e) => onUpdateStatus(p.id, e.target.value as PropertyStatus)}
                      className="h-9 cursor-pointer rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-800"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="sold">Sold / Leased</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => onOpenProperty(p.id)}
                      className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-stone-200 px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open
                    </button>
                    <button
                      type="button"
                      aria-label="Delete listing"
                      onClick={() => onDeleteListing(p.id)}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Saved */}
      {tab === 'saved' && (
        <div>
          {savedProperties.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-semibold text-stone-900">
                No saved properties yet
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Tap the heart icon on any residence to shortlist it here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {savedProperties.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  currency={currency}
                  t={t}
                  isSaved={true}
                  onToggleSave={onToggleSave}
                  onOpen={onOpenProperty}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Inquiries */}
      {tab === 'inquiries' && (
        <div>
          {inquiries.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
              <p className="font-display text-lg font-semibold text-stone-900">No inquiries yet</p>
              <p className="mt-1 text-sm text-stone-600">
                Messages you send from property pages will appear here for easy tracking.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div key={inq.id} className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => onOpenProperty(inq.propertyId)}
                      className="cursor-pointer text-start font-display text-base font-bold text-emerald-900 hover:underline"
                    >
                      {inq.propertyTitle}
                    </button>
                    <span className="text-xs text-stone-500 tabular-nums">{inq.createdAt}</span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">
                    {inq.senderName} · {inq.senderEmail}
                    {inq.preferredDate ? ` · Viewing: ${inq.preferredDate}` : ''}
                  </p>
                  <p className="mt-2.5 text-sm text-stone-700">{inq.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Preferences & Profile */}
      {tab === 'prefs' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={saveProfileForm}
            className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-7"
          >
            <h2 className="font-display text-lg font-bold text-stone-900">{t.signInTitle}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">Role</label>
                <select
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value as UserProfile['role'])}
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
                >
                  <option value="Buyer">Buyer</option>
                  <option value="Owner / Seller">Owner / Seller</option>
                  <option value="Investor">Investor</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">Email</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">Phone</label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="h-10 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm focus:border-emerald-800 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="h-10 cursor-pointer rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              {t.signInBtn}
            </button>
          </form>

          <div className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-stone-900">{t.preferencesTab}</h2>
            <div>
              <label className="mb-2 block text-xs font-semibold text-stone-700">
                Language / زبان / اللغة
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'en', label: 'English' },
                    { id: 'ur', label: 'اردو' },
                    { id: 'ar', label: 'العربية' },
                  ] as const
                ).map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onChangeLanguage(l.id)}
                    className={`h-10 cursor-pointer rounded-lg border text-xs font-semibold transition-colors ${
                      language === l.id
                        ? 'border-emerald-900 bg-emerald-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-stone-700">
                Display currency
              </label>
              <select
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
                className="h-10 w-full cursor-pointer rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-medium focus:border-emerald-800 focus:bg-white focus:outline-none"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
