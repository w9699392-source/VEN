import {
  Home,
  Search,
  PlusSquare,
  Calculator,
  User,
  Menu,
  X,
  Plus,
  Globe,
} from 'lucide-react';
import { CurrencyCode, Language, RoutePage } from '../types';
import { CURRENCY_LIST } from '../lib/currency';
import { Translations } from '../lib/i18n';

interface HeaderProps {
  route: RoutePage;
  onNavigate: (page: RoutePage) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  currency: CurrencyCode;
  onChangeCurrency: (curr: CurrencyCode) => void;
  t: Translations;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  savedCount: number;
}

export function Header({
  route,
  onNavigate,
  language,
  onChangeLanguage,
  currency,
  onChangeCurrency,
  t,
  mobileMenuOpen,
  setMobileMenuOpen,
  savedCount,
}: HeaderProps) {
  const navItems: { id: RoutePage; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'explore', label: t.navExplore },
    { id: 'tools', label: t.navTools },
    { id: 'account', label: t.navAccount },
  ];

  const handleNav = (page: RoutePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full max-w-full border-b border-stone-200/80 bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand mark + wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex min-w-0 shrink-0 cursor-pointer items-center gap-2 focus-visible:outline-2 focus-visible:outline-emerald-800"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-900 text-xs font-bold text-white sm:h-9 sm:w-9 sm:text-sm">
              V
            </span>
            <span className="font-display truncate text-base font-bold tracking-tight text-stone-900 whitespace-nowrap sm:text-xl">
              {t.brand}
            </span>
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = route === item.id || (route === 'detail' && item.id === 'explore');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${
                    active
                      ? 'text-emerald-900 underline decoration-emerald-800 decoration-2 underline-offset-8'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {item.label}
                  {item.id === 'account' && savedCount > 0 ? ` (${savedCount})` : ''}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + compact controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              className="hidden h-9 cursor-pointer rounded-lg border border-stone-200 bg-white px-2 text-xs font-semibold text-stone-700 focus:border-emerald-800 focus:outline-none lg:block"
            >
              {CURRENCY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            <select
              aria-label="Language"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as Language)}
              className="hidden h-9 cursor-pointer rounded-lg border border-stone-200 bg-white px-2 text-xs font-semibold text-stone-700 focus:border-emerald-800 focus:outline-none lg:block"
            >
              <option value="en">EN</option>
              <option value="ur">اردو</option>
              <option value="ar">العربية</option>
            </select>

            <button
              type="button"
              onClick={() => handleNav('post')}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-emerald-900 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap sm:gap-1.5 sm:px-4 sm:text-sm"
            >
              <Plus className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="sm:hidden">{t.navPostShort}</span>
              <span className="hidden sm:inline">{t.navPostFull}</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-stone-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="absolute end-0 top-0 flex h-full w-72 max-w-[85vw] flex-col bg-[#FAF9F6] shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-stone-200 px-4">
              <span className="font-display text-lg font-bold text-stone-900">{t.brand}</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-stone-600 hover:bg-stone-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                    route === item.id
                      ? 'bg-emerald-900 text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'account' && savedCount > 0 && (
                    <span className="text-xs opacity-80">{savedCount}</span>
                  )}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleNav('post')}
                className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-900 text-sm font-semibold text-emerald-900 hover:bg-emerald-50"
              >
                <Plus className="h-4 w-4" />
                {t.navPostFull}
              </button>

              <div className="mt-6 space-y-4 border-t border-stone-200 pt-5">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                    <Globe className="h-3.5 w-3.5" />
                    Language / زبان / اللغة
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'en', label: 'EN' },
                        { id: 'ur', label: 'اردو' },
                        { id: 'ar', label: 'عربي' },
                      ] as const
                    ).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => onChangeLanguage(l.id)}
                        className={`h-9 cursor-pointer rounded-lg border text-xs font-semibold transition-colors ${
                          language === l.id
                            ? 'border-emerald-900 bg-emerald-900 text-white'
                            : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-currency"
                    className="mb-1.5 block text-xs font-semibold text-stone-600"
                  >
                    Currency
                  </label>
                  <select
                    id="drawer-currency"
                    value={currency}
                    onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
                    className="h-10 w-full cursor-pointer rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
                  >
                    {CURRENCY_LIST.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

interface MobileBottomNavProps {
  route: RoutePage;
  onNavigate: (page: RoutePage) => void;
  t: Translations;
}

export function MobileBottomNav({ route, onNavigate, t }: MobileBottomNavProps) {
  const tabs: { id: RoutePage; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.bottomHome, icon: Home },
    { id: 'explore', label: t.bottomExplore, icon: Search },
    { id: 'post', label: t.bottomPost, icon: PlusSquare },
    { id: 'tools', label: t.bottomTools, icon: Calculator },
    { id: 'account', label: t.bottomAccount, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-14 max-w-full grid-cols-5 items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = route === tab.id || (route === 'detail' && tab.id === 'explore');
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex h-full min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                active ? 'text-emerald-900' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className="max-w-full truncate text-[10px] font-semibold leading-tight tracking-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

interface FooterProps {
  onNavigate: (page: RoutePage) => void;
  t: Translations;
}

export function Footer({ onNavigate, t }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-sm font-bold text-white">
                V
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {t.brand}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">{t.footerAbout}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
                Marketplace
              </h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('explore')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.navExplore}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('post')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.navPostFull}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
                {t.navTools}
              </h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('tools')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.mortgageCalc}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('tools')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.yieldCalc}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-white uppercase">
                {t.navAccount}
              </h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('account')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.myListings}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('account')}
                    className="cursor-pointer hover:text-white"
                  >
                    {t.savedProperties}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t.brand}. {t.footerRights}
          </p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
