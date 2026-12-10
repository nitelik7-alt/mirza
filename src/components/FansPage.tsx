import React, { useState } from 'react';
import { Bus, CheckCircle2, Flag, MapPin, Users } from 'lucide-react';
import { CLUB_FACTS, CLUB_IMAGES, PageId } from '../data/clubData';
import { ClubSubNav } from './ClubOutlookPage';
import { ResilientImage } from './ResilientImage';

export const FansPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventChoice, setEventChoice] = useState('İnegöl Kafkas Maçı Tribün Buluşması (13 Aralık)');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3 || phone.trim().length < 7) {
      setError('Lütfen ad soyad ve geçerli bir telefon numarası giriniz.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
            BİRLİKTE DAHA GÜÇLÜYÜZ · TRİBÜN VE DEPLASMAN MERKEZİ
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Forza Güneyliler ve Şanlıurfaspor Taraftarı
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
            11 Nisan Stadyumu'nun 90 dakika susmayan sesi, Türkiye'nin dört bir yanındaki
            deplasmanların değişmeyen sarı-yeşil gücü.
          </p>
        </div>
      </section>

      <ClubSubNav activePage="fans" onNavigate={onNavigate} />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Tribün Vitrin Kartı */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#E2DFD3]">
            <ResilientImage
              src={CLUB_IMAGES.fansForza}
              alt="Forza Güneyliler Tribün Atmosferi — Sarı Yeşil Sevdamız"
              aspectClass="aspect-[16/9] lg:h-full"
            />
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E2DFD3] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0E6B3A]">FORZA GÜNEYLİLER</p>
              <h2 className="font-display text-3xl font-bold text-[#111512]">
                Armanın Peşinde Ömür Boyu
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Forza Güneyliler, yalnızca maç günleri tribünleri dolduran bir taraftar grubu değil;
                Şanlıurfa'nın sokaklarında, sosyal sorumluluk projelerinde ve zorlu deplasman
                yollarında kulübün en büyük destekçisidir.
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Güneydoğu'nun sıcaklığını ve Urfa insanının misafirperverliğini fair-play ruhuyla
                birleştiren tribünlerimiz, {CLUB_FACTS.stadium}'nda rakipler için en zorlu atmosferi
                oluşturur.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2DFD3]">
              <div>
                <p className="text-xs text-neutral-500">Evimiz</p>
                <p className="font-display text-xl font-bold text-[#111512]">
                  {CLUB_FACTS.stadium}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Kapasite</p>
                <p className="font-mono text-xl font-bold text-[#0E6B3A] tabular-nums">
                  {CLUB_FACTS.capacity}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Deplasman & Tribün Organizasyonları + Katılım Formu */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#111512]">
              Yaklaşan Tribün ve Deplasman Organizasyonları
            </h2>

            <div className="space-y-4">
              <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-semibold text-[#0E6B3A] inline-flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5" />
                    <span>İç Saha Koreografi ve Atkı Şöleni</span>
                  </span>
                  <span>13 Aralık 2026 · 11:00</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111512]">
                  İnegöl Kafkas Maçı Öncesi Maraton Tribünü Buluşması
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Maç saatinden 2 saat önce 11 Nisan Stadyumu Kuzey ve Maraton kapıları önünde
                  toplanıyoruz. Tüm taraftarlarımızın sarı-yeşil forma ve atkılarıyla tribünde yerini
                  alması rica olunur.
                </p>
              </div>

              <div className="bg-white border border-[#E2DFD3] rounded-lg p-6 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-semibold text-[#0E6B3A] inline-flex items-center gap-1.5">
                    <Bus className="w-3.5 h-3.5" />
                    <span>Deplasman Otobüs Organizasyonu</span>
                  </span>
                  <span>20 Aralık 2026 · Hareket 06:00</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111512]">
                  Muş Spor Kulübü Deplasman Seferi (17. Hafta)
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  İlk devrenin kapanış maçında zirve mücadelesi veren takımımızı Muş Şehir Stadı'nda
                  yalnız bırakmıyoruz. Hareket noktası: Eski 11 Nisan Stadyumu Meydanı.
                </p>
                <p className="text-xs text-neutral-500 flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0E6B3A]" />
                  <span>Güzergah: Şanlıurfa — Diyarbakır — Muş (Gidiş-Dönüş)</span>
                </p>
              </div>
            </div>
          </div>

          {/* Sağ: Organizasyon Başvuru Formu */}
          <div className="lg:col-span-5 bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E6B3A]">
                <Users className="w-4 h-4" />
                <span>TARAFTAR İLETİŞİMİ</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#111512]">
                Deplasman & Tribün Kaydı
              </h3>
              <p className="text-xs text-neutral-600">
                Organizasyon duyuruları ve deplasman otobüs koordinasyonu için ön kayıt bırakın.
              </p>
            </div>

            {submitted ? (
              <div className="bg-white border border-[#0E6B3A]/30 rounded-lg p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#0E6B3A] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Ön Kaydınız Alındı</span>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Teşekkürler <span className="font-semibold">{name}</span>.{' '}
                  <span className="font-semibold">{eventChoice}</span> için hareket ve toplanma
                  bilgileri telefon numaranıza iletilecektir.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                  }}
                  className="text-xs font-semibold text-[#0E6B3A] underline"
                >
                  Yeni Kayıt Oluştur
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="fan-name" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Ad Soyad
                  </label>
                  <input
                    id="fan-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn. Halil Demir"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                  />
                </div>

                <div>
                  <label htmlFor="fan-phone" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Cep Telefonu
                  </label>
                  <input
                    id="fan-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                  />
                </div>

                <div>
                  <label htmlFor="fan-event" className="block text-xs font-semibold text-neutral-700 mb-1">
                    Katılmak İstediğiniz Organizasyon
                  </label>
                  <select
                    id="fan-event"
                    value={eventChoice}
                    onChange={(e) => setEventChoice(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2DFD3] rounded-md focus:outline-none focus:border-[#0E6B3A]"
                  >
                    <option>İnegöl Kafkas Maçı Tribün Buluşması (13 Aralık)</option>
                    <option>Muş SK Deplasman Otobüsü (20 Aralık)</option>
                    <option>Forza Güneyliler Gönüllü Ekip</option>
                  </select>
                </div>

                {error && <p className="text-xs text-red-700 font-medium">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-md bg-[#0E6B3A] hover:bg-[#094D29] text-white text-sm font-semibold transition-colors"
                >
                  Organizasyona Kayıt Ol
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
