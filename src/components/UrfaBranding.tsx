import React from 'react';

interface CrestProps {
  className?: string;
}

/**
 * Şanlıurfaspor Kulübü Resmi Arması
 */
export const SanliurfasporCrest: React.FC<CrestProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <img
      src="/assets/aistudio/_anl_urfaspor_d473ac5a.png"
      alt="Şanlıurfaspor Kulübü Resmi Arması"
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 select-none ${className}`}
    />
  );
};

/**
 * Göbeklitepe & Harran Mimari Kenar Motifi (İnce 1px Ayırıcı Bant)
 */
export const GobeklitepeDivider: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const stroke = dark ? 'rgba(234, 179, 8, 0.28)' : 'rgba(14, 107, 58, 0.22)';
  return (
    <div className="w-full overflow-hidden py-1 select-none" aria-hidden="true">
      <svg className="w-full h-4" viewBox="0 0 1200 16" preserveAspectRatio="none" fill="none">
        <line x1="0" y1="8" x2="540" y2="8" stroke={stroke} strokeWidth="1" />
        {/* Merkez Göbeklitepe T-Dikilitaş ve Kemer Sembolü */}
        <path d="M560 13V4H574V13" stroke={stroke} strokeWidth="1.2" />
        <path d="M585 3H615V7H604V14H596V7H585V3Z" stroke={stroke} strokeWidth="1.2" />
        <path d="M626 13V4H640V13" stroke={stroke} strokeWidth="1.2" />
        <line x1="660" y1="8" x2="1200" y2="8" stroke={stroke} strokeWidth="1" />
      </svg>
    </div>
  );
};

/**
 * A Takım Oyuncu Forma Kartı Görseli (Resmi arma + numara)
 */
export const PlayerJerseyVisual: React.FC<{
  number: number;
  position: string;
  isKeeper?: boolean;
}> = ({ number, position, isKeeper = false }) => {
  const primary = isKeeper ? '#111512' : '#0E6B3A';
  const secondary = isKeeper ? '#EAB308' : '#EAB308';
  const accentText = isKeeper ? '#EAB308' : '#FFFFFF';

  return (
    <div className="relative w-full aspect-[4/3] bg-[#F2F0E8] border-b border-[#E2DFD3] flex items-center justify-center overflow-hidden">
      {/* Arka Plan İnce Göbeklitepe Geometrik Izgara */}
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 320 240"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 240V60C40 30 70 15 160 15C250 15 280 30 280 60V240" stroke="#0E6B3A" strokeWidth="1" />
        <line x1="0" y1="190" x2="320" y2="190" stroke="#C98A04" strokeWidth="0.75" />
      </svg>

      {/* Forma SVG */}
      <svg viewBox="0 0 220 190" className="w-44 h-36 relative z-10 drop-shadow-sm" fill="none">
        {/* Gövde ve Kollar */}
        <path
          d="M68 20L32 42L44 76L62 68V170H158V68L176 76L188 42L152 20L132 14C125 24 95 24 88 14L68 20Z"
          fill={primary}
          stroke="#0B0E0C"
          strokeWidth="2.5"
        />
        {/* Çubuklu veya Kaleci Şerit Deseni */}
        {!isKeeper ? (
          <>
            <rect x="74" y="21" width="14" height="147" fill={secondary} opacity="0.92" />
            <rect x="103" y="24" width="14" height="144" fill={secondary} opacity="0.92" />
            <rect x="132" y="21" width="14" height="147" fill={secondary} opacity="0.92" />
          </>
        ) : (
          <path d="M62 85H158V102H62V85Z" fill={secondary} opacity="0.22" />
        )}
        {/* Yaka & Kol Manşeti */}
        <path d="M88 14C95 26 125 26 132 14" stroke="#EAB308" strokeWidth="3.5" fill="none" />
        <line x1="34" y1="46" x2="46" y2="73" stroke="#EAB308" strokeWidth="3" />
        <line x1="186" y1="46" x2="174" y2="73" stroke="#EAB308" strokeWidth="3" />

        {/* Göğüste Resmi Kulüp Arması */}
        <image
          href="/assets/aistudio/_anl_urfaspor_d473ac5a.png"
          x="126"
          y="34"
          width="20"
          height="20"
        />

        {/* Sırt / Göğüs Numarası Plakası */}
        <rect x="82" y="64" width="56" height="60" rx="4" fill="#0B0E0C" fillOpacity="0.82" />
        <text
          x="110"
          y="108"
          textAnchor="middle"
          fill={accentText}
          fontSize="42"
          fontWeight="800"
          fontFamily="Barlow Condensed, sans-serif"
        >
          {number}
        </text>
      </svg>

      {/* Sağ Alt Mevki Kısaltması — Sade Tipografi (Pill Yok) */}
      <span className="absolute bottom-3 right-4 font-mono text-[11px] font-semibold tracking-wider text-[#0E6B3A] tabular-nums">
        {position.toUpperCase()} · #{number}
      </span>
    </div>
  );
};
