import React from 'react';
import { ArrowRight, Building2, Target, TrendingUp } from 'lucide-react';
import { CLUB_FACTS, CLUB_IMAGES, PageId } from '../data/clubData';
import { ResilientImage } from './ResilientImage';
import { GobeklitepeDivider } from './UrfaBranding';

interface ClubSubNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const ClubSubNav: React.FC<ClubSubNavProps> = ({ activePage, onNavigate }) => {
  const items: { id: PageId; label: string }[] = [
    { id: 'club', label: 'Kulübün Gidişatı' },
    { id: 'fans', label: 'Taraftar · Forza Güneyliler' },
    { id: 'history', label: 'Kulüp Tarihi (1969)' },
  ];

  return (
    <div className="bg-[#F2F0E8] border-b border-[#E2DFD3]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activePage === item.id
                ? 'bg-[#0E6B3A] text-white'
                : 'text-neutral-700 hover:bg-white hover:text-[#111512]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export const ClubOutlookPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
            KURUMSAL VİZYON VE STRATEJİ
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Kulübün Gidişatı, Mali Yapı ve Gelecek Hedefleri
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
            Sportif istikrar, yönetimsel şeffaflık, mali disiplin ve Şanlıurfa futbolunun sürdürülebilir
            geleceğine dair güncel değerlendirme.
          </p>
        </div>
      </section>

      <ClubSubNav activePage="club" onNavigate={onNavigate} />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* 3 Ana Durum Göstergesi (Doğrulanabilir Verilerle) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 space-y-3">
            <TrendingUp className="w-6 h-6 text-[#0E6B3A]" />
            <h2 className="font-display text-2xl font-bold text-[#111512]">
              Sportif İvme ve Hedef
            </h2>
            <p className="font-mono text-2xl font-bold text-[#0E6B3A] tabular-nums">
              31 Puan · +17 Averaj
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              2026–2027 sezonunda {CLUB_FACTS.league}'ta ilk 15 haftada yalnızca 2 mağlubiyet alan
              ekibimiz, Teknik Direktör {CLUB_FACTS.coach} yönetiminde doğrudan Play-Off ve üst lig
              yarışı içindedir.
            </p>
          </div>

          <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 space-y-3">
            <Building2 className="w-6 h-6 text-[#0E6B3A]" />
            <h2 className="font-display text-2xl font-bold text-[#111512]">
              Yönetim ve Genel Kurul Süreci
            </h2>
            <p className="font-mono text-lg font-bold text-[#111512]">
              Kurumsal Yeniden Yapılanma
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              2026 yılı içindeki genel kurul süreçlerinin ardından Aralık ayı başında yaşanan başkanlık
              değişimi sonrasında kulübümüz; şeffaf bütçe denetimi ve kentin dinamiklerini bir araya
              getiren kurumsal yönetim modeli üzerine odaklanmıştır.
            </p>
          </div>

          <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 space-y-3">
            <Target className="w-6 h-6 text-[#0E6B3A]" />
            <h2 className="font-display text-2xl font-bold text-[#111512]">
              Mali Disiplin ve Sponsorluk
            </h2>
            <p className="font-mono text-lg font-bold text-[#111512]">
              Sürdürülebilir Gelir Modeli
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              İsim sponsorlukları, UrfaStore lisanslı ürün gelirleri ve 11 Nisan Stadyumu maç günü
              hasılatıyla oyuncu ödemelerinin düzenli tutulması ve transfer tahtası risklerinin
              önlenmesi temel önceliktir.
            </p>
          </div>
        </div>

        <GobeklitepeDivider />

        {/* Detaylı Yol Haritası */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#E2DFD3]">
            <ResilientImage
              src={CLUB_IMAGES.matchVictory}
              alt="Şanlıurfaspor saha içi takım birlikteliği"
              aspectClass="h-full min-h-[280px]"
            />
          </div>
          <div className="lg:col-span-7 bg-white border border-[#E2DFD3] rounded-lg p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#111512]">
              Gelecek Vizyonu: 2026–2028 Yol Haritası
            </h2>
            <div className="space-y-5 divide-y divide-[#E2DFD3]">
              <div className="pt-0">
                <h3 className="font-display text-xl font-bold text-[#0E6B3A]">
                  01. TFF 1. Lig’e Geri Dönüş
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-1">
                  Devre arası öncesi kalan İnegöl Kafkas ve Muş SK maçlarından maksimum puanı alarak
                  ikinci yarıya zirve ortağı olarak girmek ve 28.965 kişilik 11 Nisan Stadyumu
                  avantajıyla Play-Off engelini aşmak.
                </p>
              </div>
              <div className="pt-4">
                <h3 className="font-display text-xl font-bold text-[#0E6B3A]">
                  02. Şanlıurfa Altyapı ve Genç Yetenek Havuzu
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-1">
                  Şanlıurfa ve Güneydoğu Anadolu'nun genç futbolcularını A Takım rotasyonuna kazandırarak
                  kadro yaş ortalamasını dengelemek ve kulübe ekonomik değer üretmek.
                </p>
              </div>
              <div className="pt-4">
                <h3 className="font-display text-xl font-bold text-[#0E6B3A]">
                  03. Şehirle Bütünleşen Kurumsal Yapı
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-1">
                  Yerel sanayi, tarım kuruluşları, sivil toplum ve Forza Güneyliler başta olmak üzere
                  tüm taraftar gruplarıyla kalıcı bir istişare zemini oluşturmak.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('standings')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B3A] hover:text-[#094D29]"
              >
                <span>Güncel Lig Tablosunu ve Fikstürü İncele</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
