import React, { useState } from 'react';
import { CLUB_FACTS, CLUB_IMAGES, HISTORY_MILESTONES, PageId } from '../data/clubData';
import { ClubSubNav } from './ClubOutlookPage';
import { ResilientImage } from './ResilientImage';
import { GobeklitepeDivider, SanliurfasporCrest } from './UrfaBranding';

export const HistoryPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentMilestone = HISTORY_MILESTONES[activeIndex];

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      {/* Üst Arşiv Başlığı */}
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
            KULÜP ARŞİVİ · 1969 — 2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            1969'dan Günümüze Şanlıurfaspor Tarihi
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
            Üç yerel kulübün birleşimiyle doğan, Şanlıurfa'nın kurtuluş ve medeniyet mirasıyla
            bütünleşen yarım asrı aşkın futbol tarihi.
          </p>
        </div>
      </section>

      <ClubSubNav activePage="history" onNavigate={onNavigate} />

      {/* Ana Editoryal Anlatım */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Göbeklitepe & Balıklıgöl Kültürel Köprü */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#E2DFD3]">
            <ResilientImage
              src={CLUB_IMAGES.heritageUrfa}
              alt="Göbeklitepe ve Balıklıgöl — Şanlıurfaspor'un Kültürel Kökleri"
              aspectClass="aspect-[16/9] lg:h-full"
            />
          </div>
          <div className="lg:col-span-5 bg-white border border-[#E2DFD3] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <SanliurfasporCrest className="w-10 h-11" />
                <div>
                  <p className="text-xs font-semibold text-[#0E6B3A]">RENKLERİN ANLAMI</p>
                  <p className="font-display text-xl font-bold text-[#111512]">
                    Buğday Filizi ve Altın Başak
                  </p>
                </div>
              </div>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-[#0E6B3A] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                1969 yılında Kahraman Uyanışspor, Beşiktaş ve 11 Nisanspor kulüplerinin birleşimiyle
                kurulan Şanlıurfaspor'un sarı ve yeşil renkleri, dönemin kurucu isimlerinden Mustafa
                Dişli tarafından Harran Ovası'nın bereketli topraklarından ilhamla seçilmiştir: Yeşil
                baharda filizlenen buğdayı, sarı ise hasada duran altın başağı simgeler.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2DFD3] text-xs text-neutral-500 space-y-1">
              <p>İlk Kulüp Başkanı: Mustafa Kılıç (1969)</p>
              <p>Takma Ad: Ceylanlar · İç Saha: {CLUB_FACTS.stadium}</p>
            </div>
          </div>
        </div>

        <GobeklitepeDivider />

        {/* İnteraktif Dönem Seçici (1969 -> 2026) */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0E6B3A]">KRONOLOJİK ARŞİV</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111512]">
              Dönüm Noktaları ve Unutulmaz Yıllar
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {HISTORY_MILESTONES.map((item, idx) => (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2.5 rounded-md font-mono text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                  activeIndex === idx
                    ? 'bg-[#0B0E0C] text-[#EAB308] border-[#0B0E0C]'
                    : 'bg-white text-[#111512] border-[#E2DFD3] hover:border-[#0E6B3A]'
                }`}
              >
                {item.year}
              </button>
            ))}
          </div>

          {/* Seçili Dönem Detay Paneli */}
          <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-4xl sm:text-5xl font-bold text-[#0E6B3A] tabular-nums">
                {currentMilestone.year}
              </p>
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                {currentMilestone.era}
              </p>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-display text-3xl font-bold text-[#111512]">
                {currentMilestone.title}
              </h3>
              <p className="text-base text-neutral-700 leading-relaxed max-w-2xl">
                {currentMilestone.description}
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed pt-4 border-t border-[#E2DFD3] max-w-2xl">
                {currentMilestone.detail}
              </p>
            </div>
          </div>
        </div>

        {/* 11 Nisan Stadyumu Tarihi Özeti */}
        <div className="bg-[#0B0E0C] text-white rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold text-[#EAB308]">MABET ARŞİVİ</p>
            <h2 className="font-display text-3xl font-bold text-white">
              Eski Şehir Stadından 11 Nisan Stadyumu’na
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Şanlıurfa'nın düşman işgalinden kurtuluş günü olan 11 Nisan'ın hatırasını taşıyan
              stadyumumuz; 2010 Türkiye Kupası Finali ve 2024 Süper Kupa Finali gibi Türk futbol
              tarihinin dev organizasyonlarına ev sahipliği yapmış, {CLUB_FACTS.capacity} koltuk
              kapasiteli modern bir futbol mabedidir.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-md overflow-hidden border border-white/15">
            <ResilientImage
              src={CLUB_IMAGES.heroStadium}
              alt="11 Nisan Stadyumu Genel Görünüm"
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
