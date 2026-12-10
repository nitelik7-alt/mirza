import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { PageId, CLUB_FACTS } from '../data/clubData';
import { SanliurfasporCrest, GobeklitepeDivider } from './UrfaBranding';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const ClubHeader: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  const [clubDropdownOpen, setClubDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setClubDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setClubDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isClubSubpage =
    activePage === 'club' || activePage === 'fans' || activePage === 'history';

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E0C]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Crest */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB308]"
        >
          <SanliurfasporCrest className="w-8 h-9 shrink-0" />
          <span className="font-display text-2xl font-extrabold tracking-tight text-white">
            ŞANLIURFASPOR
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Ana Menü"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activePage === 'home'
                ? 'text-white border-[#EAB308]'
                : 'border-transparent hover:text-white hover:border-white/30'
            }`}
          >
            Ana Sayfa
          </button>

          <button
            type="button"
            onClick={() => handleNav('squad')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activePage === 'squad'
                ? 'text-white border-[#EAB308]'
                : 'border-transparent hover:text-white hover:border-white/30'
            }`}
          >
            A Takım
          </button>

          <button
            type="button"
            onClick={() => handleNav('standings')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activePage === 'standings'
                ? 'text-white border-[#EAB308]'
                : 'border-transparent hover:text-white hover:border-white/30'
            }`}
          >
            Puan Durumu
          </button>

          <button
            type="button"
            onClick={() => handleNav('news')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              activePage === 'news'
                ? 'text-white border-[#EAB308]'
                : 'border-transparent hover:text-white hover:border-white/30'
            }`}
          >
            Haberler
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setClubDropdownOpen((prev) => !prev)}
              aria-expanded={clubDropdownOpen}
              className={`py-1 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isClubSubpage
                  ? 'text-white border-[#EAB308]'
                  : 'border-transparent hover:text-white hover:border-white/30'
              }`}
            >
              <span>Kulüp</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  clubDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {clubDropdownOpen && (
              <div className="absolute left-0 top-full mt-3 w-64 bg-[#121814] border border-white/15 rounded-lg shadow-xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleNav('club')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex flex-col ${
                    activePage === 'club'
                      ? 'bg-[#0E6B3A]/30 text-[#EAB308]'
                      : 'text-neutral-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="font-semibold">Kulübün Gidişatı</span>
                  <span className="text-xs text-neutral-400">Vizyon, mali yapı ve hedefler</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('fans')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex flex-col ${
                    activePage === 'fans'
                      ? 'bg-[#0E6B3A]/30 text-[#EAB308]'
                      : 'text-neutral-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="font-semibold">Taraftar · Forza Güneyliler</span>
                  <span className="text-xs text-neutral-400">Tribün kültürü ve deplasmanlar</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('history')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex flex-col ${
                    activePage === 'history'
                      ? 'bg-[#0E6B3A]/30 text-[#EAB308]'
                      : 'text-neutral-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="font-semibold">Kulüp Tarihi (1969)</span>
                  <span className="text-xs text-neutral-400">1969'dan günümüze unutulmaz anlar</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 1 Primary CTA Action (UrfaStore + Sepet) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (activePage === 'store' && cartCount > 0) {
                onOpenCart();
              } else {
                handleNav('store');
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0E6B3A] hover:bg-[#138A4B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
          >
            <ShoppingBag className="w-4 h-4 text-[#EAB308]" />
            <span>Mağaza</span>
            {cartCount > 0 && (
              <span className="font-mono text-xs text-[#EAB308] tabular-nums">({cartCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            className="lg:hidden p-2.5 rounded-md text-neutral-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil Navigasyon Çekmecesi */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#121814] border-t border-white/10 px-4 py-4 space-y-1">
          {(
            [
              ['home', 'Ana Sayfa'],
              ['squad', 'A Takım'],
              ['standings', 'Puan Durumu'],
              ['news', 'Haberler'],
              ['club', 'Kulübün Gidişatı'],
              ['fans', 'Taraftar · Forza Güneyliler'],
              ['history', 'Kulüp Tarihi (1969)'],
              ['store', 'UrfaStore Mağaza'],
            ] as [PageId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(id)}
              className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                activePage === id
                  ? 'bg-[#0E6B3A] text-white'
                  : 'text-neutral-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export const ClubFooter: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0E0C] text-neutral-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-12 pb-8">
        <GobeklitepeDivider dark />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SanliurfasporCrest className="w-10 h-11" />
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight text-white">
                  ŞANLIURFASPOR KULÜBÜ
                </p>
                <p className="text-xs text-[#EAB308] font-medium">
                  Kuruluş 1969 · Sarı-Yeşil Sevda
                </p>
              </div>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
              Balıklıgöl'ün sükunetinden Harran Ovası'nın bereketine, Göbeklitepe'nin 12 bin yıllık
              tarihinden 11 Nisan Stadyumu'nun coşkusuna uzanan kadim şehir kulübü.
            </p>
            <p className="text-xs text-neutral-500">
              {CLUB_FACTS.stadium} · {CLUB_FACTS.district} · Kapasite: {CLUB_FACTS.capacity}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-base font-bold tracking-wide text-white">
              Sportif & Kulüp
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-[#EAB308] transition-colors">
                  Ana Sayfa
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('squad')} className="hover:text-[#EAB308] transition-colors">
                  A Takım Kadrosu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('standings')} className="hover:text-[#EAB308] transition-colors">
                  Puan Durumu ve Fikstür
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('news')} className="hover:text-[#EAB308] transition-colors">
                  Haberler ve Duyurular
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-base font-bold tracking-wide text-white">
              Kültür, Tribün & Mağaza
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => go('club')} className="hover:text-[#EAB308] transition-colors">
                  Kulübün Gidişatı ve Vizyon
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('fans')} className="hover:text-[#EAB308] transition-colors">
                  Taraftar · Forza Güneyliler
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('history')} className="hover:text-[#EAB308] transition-colors">
                  Kulüp Tarihi (1969–2026)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('store')} className="hover:text-[#EAB308] transition-colors">
                  UrfaStore Resmi Mağaza
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 {CLUB_FACTS.fullName}. Tüm hakları saklıdır.</p>
          <p className="font-mono tabular-nums">
            {CLUB_FACTS.league} · {CLUB_FACTS.season} Sezonu
          </p>
        </div>
      </div>
    </footer>
  );
};
