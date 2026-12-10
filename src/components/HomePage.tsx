import React from 'react';
import { ArrowRight, Calendar, MapPin, Shield, ShoppingBag, Trophy, Users } from 'lucide-react';
import {
  CLUB_FACTS,
  CLUB_IMAGES,
  CLUB_NEWS,
  FIXTURES_AND_RESULTS,
  NewsArticle,
  PageId,
  STORE_PRODUCTS,
} from '../data/clubData';
import { ResilientImage } from './ResilientImage';
import { GobeklitepeDivider, SanliurfasporCrest } from './UrfaBranding';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectArticle }) => {
  const nextMatch = FIXTURES_AND_RESULTS.find((m) => m.status === 'upcoming')!;
  const lastMatch = FIXTURES_AND_RESULTS.find((m) => m.status === 'completed')!;
  const leadNews = CLUB_NEWS[0];
  const secondaryNews = CLUB_NEWS.slice(1, 3);
  const archiveNews = CLUB_NEWS.slice(3, 5);
  const featuredProducts = STORE_PRODUCTS.slice(0, 2);

  return (
    <div>
      {/* 1. HERO: 11 Nisan Stadyumu + Arma + Güçlü Slogan */}
      <section className="relative bg-[#0B0E0C] text-white overflow-hidden">
        <div className="relative min-h-[560px] lg:min-h-[650px] flex items-end">
          <img
            src={CLUB_IMAGES.heroStadium}
            alt="Şanlıurfaspor Tribünleri ve Sarı-Yeşil Bayrak"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[50%_38%]"
          />
          {/* Ölçülü Kontrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E0C] via-[#0B0E0C]/55 to-[#0B0E0C]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E0C]/88 via-[#0B0E0C]/45 to-transparent" />

          <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 pt-20 pb-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-4">
                  <SanliurfasporCrest className="w-14 h-16 shrink-0" />
                  <div className="text-xs sm:text-sm text-neutral-300 font-medium">
                    <span>{CLUB_FACTS.fullName}</span>
                    <span className="mx-2 text-[#EAB308]" aria-hidden="true">·</span>
                    <span>Kuruluş {CLUB_FACTS.founded}</span>
                    <span className="mx-2 text-[#EAB308]" aria-hidden="true">·</span>
                    <span>{CLUB_FACTS.league}</span>
                  </div>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.03] text-white max-w-3xl">
                  Kadim Toprakların Sarı-Yeşil Gururu.
                </h1>

                <p className="text-base sm:text-lg text-neutral-200 max-w-2xl leading-relaxed">
                  Göbeklitepe'nin 12 bin yıllık mirası, Balıklıgöl'ün zümrütü ve Harran Ovası'nın
                  altın başağıyla yoğrulan Şanlıurfaspor; 11 Nisan Stadyumu'nda yeniden zirveye
                  yürüyor.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('standings')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#EAB308] hover:bg-[#FACC15] text-[#0B0E0C] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Maç Merkezi ve Puan Durumu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('squad')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>2026–27 A Takım Kadrosu</span>
                  </button>
                </div>
              </div>

              {/* Sağ Alt Maç Günü Kutusu (Tek Odaklı) */}
              <div className="lg:col-span-4 bg-[#121814]/90 backdrop-blur-md border border-white/15 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-semibold text-[#EAB308]">Sıradaki İç Saha Maçı</span>
                  <span className="font-mono tabular-nums">{nextMatch.weekLabel}</span>
                </div>
                <div className="space-y-1">
                  <p className="font-display text-2xl font-bold text-white leading-tight">
                    Şanlıurfaspor — İnegöl Kafkas SK
                  </p>
                  <p className="text-xs text-neutral-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#EAB308]" />
                    <span>{nextMatch.date} · {nextMatch.time}</span>
                  </p>
                  <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0E6B3A]" />
                    <span>{nextMatch.venue}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. 4-SÜTUNLU TAM GENİŞLİK MAÇ & KULÜP ŞERİDİ */}
        <div className="border-t border-white/10 bg-[#121814]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-5 pr-4">
              <p className="text-xs text-neutral-400 mb-1">Son Lig Sonucu · 15. Hafta</p>
              <p className="font-display text-xl font-bold text-white tabular-nums">
                68 Aksaray 0 - 2 Şanlıurfaspor
              </p>
              <p className="text-xs text-[#EAB308] mt-1">64' Tahsin · 82' Hüsamettin (P)</p>
            </div>
            <div className="py-5 lg:px-6">
              <p className="text-xs text-neutral-400 mb-1">Nesine 2. Lig Beyaz Grup</p>
              <p className="font-display text-xl font-bold text-white tabular-nums">
                5. Sıra · 31 Puan
              </p>
              <p className="text-xs text-neutral-400 mt-1 tabular-nums">9G · 4B · 2M · +17 Averaj</p>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <p className="text-xs text-neutral-400 mb-1">Teknik Direktör</p>
              <p className="font-display text-xl font-bold text-white">
                {CLUB_FACTS.coach}
              </p>
              <p className="text-xs text-neutral-400 mt-1">Eylül 2026'dan bu yana görevde</p>
            </div>
            <div className="py-5 lg:pl-6">
              <p className="text-xs text-neutral-400 mb-1">Mabet · Haliliye</p>
              <p className="font-display text-xl font-bold text-white tabular-nums">
                11 Nisan Stadyumu
              </p>
              <p className="text-xs text-neutral-400 mt-1 tabular-nums">{CLUB_FACTS.capacity} Seyirci Kapasitesi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EDİTORYAL 3 KATMANLI HABER PORTALI */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0E6B3A] mb-1">
              RESMİ HABER PORTALI
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111512]">
              Kulüpten Son Dakika ve Öne Çıkanlar
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B3A] hover:text-[#094D29] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Tüm Haberleri Görüntüle</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Katman 1: Ana Manşet Haberi */}
          <article className="lg:col-span-7 bg-white border border-[#E2DFD3] rounded-lg overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => onSelectArticle(leadNews)}
              className="text-left flex flex-col h-full group focus-visible:outline-2 focus-visible:outline-[#0E6B3A]"
            >
              <div className="overflow-hidden">
                <ResilientImage
                  src={leadNews.image}
                  alt={leadNews.title}
                  aspectClass="aspect-[16/9]"
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <span className="font-semibold text-[#0E6B3A]">{leadNews.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadNews.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadNews.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111512] group-hover:text-[#0E6B3A] transition-colors leading-snug">
                    {leadNews.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {leadNews.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B3A]">
                  <span>Haberi Oku</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </article>

          {/* Katman 2 & 3: İkincil Haberler ve Arşiv Listesi */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {secondaryNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E2DFD3] rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onSelectArticle(item)}
                    className="w-full text-left grid grid-cols-12 items-stretch group focus-visible:outline-2 focus-visible:outline-[#0E6B3A]"
                  >
                    <div className="col-span-4 overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        aspectClass="h-full min-h-[120px]"
                      />
                    </div>
                    <div className="col-span-8 p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                        <span className="font-semibold text-[#0E6B3A]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#111512] group-hover:text-[#0E6B3A] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            {/* Katman 3: Kısa Gündem Başlıkları */}
            <div className="bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg p-5 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#111512]">
                Gündemden Kısa Notlar
              </h3>
              <div className="divide-y divide-[#E2DFD3]">
                {archiveNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectArticle(item)}
                    className="w-full text-left py-3 first:pt-0 last:pb-0 group block"
                  >
                    <p className="text-xs text-neutral-500 mb-1">
                      {item.category} · {item.date}
                    </p>
                    <p className="text-sm font-semibold text-[#111512] group-hover:text-[#0E6B3A] transition-colors">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <GobeklitepeDivider />
      </div>

      {/* 4. ŞANLIURFA KİMLİĞİ VE KULÜP BÖLÜMLERİ (Asimetrik Bento) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sol: Göbeklitepe & Balıklıgöl Mirası */}
          <div className="lg:col-span-7 bg-[#0B0E0C] text-white rounded-lg overflow-hidden flex flex-col justify-between">
            <ResilientImage
              src={CLUB_IMAGES.heritageUrfa}
              alt="Göbeklitepe T-Dikilitaşları ve Balıklıgöl Taş Kemerleri"
              aspectClass="aspect-[16/9]"
            />
            <div className="p-6 sm:p-8 space-y-4">
              <div className="text-xs text-[#EAB308] font-semibold">
                1969'DAN GÜNÜMÜZE · ŞANLIURFA KİMLİĞİ
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Göbeklitepe'den Harran'a Uzanan Bir Futbol Mirası
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
                Kulübümüzün sarı rengi Harran Ovası'nda olgunlaşan buğday başağından, yeşili ise
                baharın ilk filizinden ve Balıklıgöl'ün derin sularından gelir. 1969'da üç yerel
                kulübün birleşimiyle kurulan Şanlıurfaspor, kentin yaşayan hafızasıdır.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0E6B3A] hover:bg-[#138A4B] text-white text-sm font-semibold transition-colors"
                >
                  <Trophy className="w-4 h-4 text-[#EAB308]" />
                  <span>Kulüp Tarihini İncele</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('club')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/20 hover:border-white/40 text-white text-sm font-medium transition-colors"
                >
                  <span>Kulübün Gidişatı</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sağ: Forza Güneyliler & UrfaStore Geçiş Kartları */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-[#E2DFD3] rounded-lg overflow-hidden flex-1 flex flex-col">
              <ResilientImage
                src={CLUB_IMAGES.fansForza}
                alt="Forza Güneyliler Şanlıurfaspor Taraftar Grubu"
                aspectClass="aspect-[16/9]"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#0E6B3A]">TRİBÜN KÜLTÜRÜ</p>
                  <h3 className="font-display text-2xl font-bold text-[#111512]">
                    Forza Güneyliler ve 11 Nisan Ruhu
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    "Birlikte Daha Güçlüyüz" şiarıyla iç sahada ve her deplasmanda takımın yanında
                    olan büyük Şanlıurfaspor taraftarı.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('fans')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B3A] hover:text-[#094D29]"
                >
                  <Users className="w-4 h-4" />
                  <span>Taraftar Sayfasına Git</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0E6B3A]">URFASTORE RESMİ MAĞAZA</p>
                  <h3 className="font-display text-2xl font-bold text-[#111512]">
                    2026–27 Lisanslı Ürünler
                  </h3>
                </div>
                <ShoppingBag className="w-6 h-6 text-[#0E6B3A]" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {featuredProducts.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => onNavigate('store')}
                    className="text-left bg-white border border-[#E2DFD3] rounded-md overflow-hidden group hover:border-[#0E6B3A] transition-colors"
                  >
                    <ResilientImage
                      src={prod.image}
                      alt={prod.name}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-3">
                      <p className="text-xs font-semibold text-[#111512] truncate group-hover:text-[#0E6B3A]">
                        {prod.name}
                      </p>
                      <p className="font-mono text-xs text-[#0E6B3A] font-semibold mt-0.5 tabular-nums">
                        {prod.price.toLocaleString('tr-TR')} TL
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="w-full py-2.5 px-4 rounded-md bg-[#0B0E0C] hover:bg-[#0E6B3A] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Shield className="w-4 h-4 text-[#EAB308]" />
                <span>Tüm Lisanslı Ürünleri İncele</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
