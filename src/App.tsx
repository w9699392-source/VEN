/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  CurrencyCode,
  FilterState,
  Inquiry,
  Language,
  Property,
  PropertyStatus,
  RoutePage,
  UserProfile,
} from './types';
import { INITIAL_PROPERTIES } from './data/properties';
import { TRANSLATIONS } from './lib/i18n';
import { Header, MobileBottomNav, Footer } from './components/HeaderFooter';
import { HomeView } from './views/HomeView';
import { ExploreView } from './views/ExploreView';
import { PropertyDetailView } from './views/PropertyDetailView';
import { PostPropertyView } from './views/PostPropertyView';
import { ToolsView } from './views/ToolsView';
import { AccountView } from './views/AccountView';

const STORAGE_KEYS = {
  properties: 'vendoora_user_properties_v1',
  saved: 'vendoora_saved_ids_v1',
  inquiries: 'vendoora_inquiries_v1',
  language: 'vendoora_lang_v1',
  currency: 'vendoora_currency_v1',
  profile: 'vendoora_profile_v1',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Guest Investor',
  email: 'guest@vendoora.example',
  phone: '',
  role: 'Owner / Seller',
  joinedAt: '2026-12-01',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<RoutePage>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [language, setLanguage] = useState<Language>(() =>
    readJson<Language>(STORAGE_KEYS.language, 'en')
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readJson<CurrencyCode>(STORAGE_KEYS.currency, 'USD')
  );
  const [userProperties, setUserProperties] = useState<Property[]>(() =>
    readJson<Property[]>(STORAGE_KEYS.properties, [])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.saved, [])
  );
  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    readJson<Inquiry[]>(STORAGE_KEYS.inquiries, [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    readJson<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [filters, setFilters] = useState<FilterState>({
    query: '',
    purpose: 'all',
    type: 'all',
    minBeds: 0,
    maxPriceUsd: null,
    city: '',
    sortBy: 'featured',
  });

  const t = TRANSLATIONS[language];

  const allProperties = useMemo(
    () => [...userProperties, ...INITIAL_PROPERTIES],
    [userProperties]
  );

  const selectedProperty = useMemo(
    () => allProperties.find((p) => p.id === selectedPropertyId) ?? null,
    [allProperties, selectedPropertyId]
  );

  const relatedProperties = useMemo(() => {
    if (!selectedProperty) return [];
    return allProperties
      .filter((p) => p.id !== selectedProperty.id && p.status === 'active')
      .slice(0, 3);
  }, [allProperties, selectedProperty]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    window.localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
  }, [language, t.dir]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(userProperties));
  }, [userProperties]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const navigate = (page: RoutePage) => {
    setRoute(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openProperty = (id: string) => {
    setSelectedPropertyId(id);
    setRoute('detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      notify(exists ? 'Removed from saved.' : 'Property saved.');
      return next;
    });
  };

  const handleSearchToExplore = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    navigate('explore');
  };

  const handlePublish = (newProp: Property) => {
    setUserProperties((prev) => [newProp, ...prev]);
    notify(t.listingPublished);
    openProperty(newProp.id);
  };

  const handleSubmitInquiry = (payload: Omit<Inquiry, 'id' | 'createdAt'>) => {
    const newInquiry: Inquiry = {
      ...payload,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: PropertyStatus) => {
    setUserProperties((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    notify('Listing status updated.');
  };

  const handleDeleteListing = (id: string) => {
    setUserProperties((prev) => prev.filter((p) => p.id !== id));
    setSavedIds((prev) => prev.filter((s) => s !== id));
    notify('Listing removed.');
  };

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF9F6] text-stone-900">
      <Header
        route={route}
        onNavigate={navigate}
        language={language}
        onChangeLanguage={setLanguage}
        currency={currency}
        onChangeCurrency={setCurrency}
        t={t}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        savedCount={savedIds.length}
      />

      <main className="w-full max-w-full flex-1">
        {route === 'home' && (
          <HomeView
            properties={allProperties}
            currency={currency}
            t={t}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onOpenProperty={openProperty}
            onNavigate={navigate}
            onSearchToExplore={handleSearchToExplore}
          />
        )}

        {route === 'explore' && (
          <ExploreView
            properties={allProperties}
            filters={filters}
            setFilters={setFilters}
            currency={currency}
            t={t}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onOpenProperty={openProperty}
          />
        )}

        {route === 'detail' && selectedProperty && (
          <PropertyDetailView
            property={selectedProperty}
            relatedProperties={relatedProperties}
            currency={currency}
            t={t}
            isSaved={savedIds.includes(selectedProperty.id)}
            onToggleSave={toggleSave}
            onBack={() => navigate('explore')}
            onOpenProperty={openProperty}
            onSubmitInquiry={handleSubmitInquiry}
            onNotify={notify}
            savedIds={savedIds}
          />
        )}

        {route === 'detail' && !selectedProperty && (
          <div className="mx-auto max-w-xl px-4 py-16 text-center">
            <p className="font-display text-2xl font-bold text-stone-900">Property not found</p>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="mt-5 h-10 cursor-pointer rounded-lg bg-emerald-900 px-5 text-sm font-semibold text-white"
            >
              {t.backToExplore}
            </button>
          </div>
        )}

        {route === 'post' && (
          <PostPropertyView
            currency={currency}
            t={t}
            profile={profile}
            onPublish={handlePublish}
          />
        )}

        {route === 'tools' && <ToolsView currency={currency} t={t} />}

        {route === 'account' && (
          <AccountView
            profile={profile}
            onUpdateProfile={(p) => {
              setProfile(p);
              notify('Profile saved.');
            }}
            properties={allProperties}
            savedIds={savedIds}
            inquiries={inquiries}
            currency={currency}
            onChangeCurrency={setCurrency}
            language={language}
            onChangeLanguage={setLanguage}
            t={t}
            onOpenProperty={openProperty}
            onToggleSave={toggleSave}
            onUpdateStatus={handleUpdateStatus}
            onDeleteListing={handleDeleteListing}
            onGoPost={() => navigate('post')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} t={t} />

      <MobileBottomNav route={route} onNavigate={navigate} t={t} />

      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 start-1/2 z-50 -translate-x-1/2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl whitespace-nowrap lg:bottom-6 rtl:translate-x-1/2"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
