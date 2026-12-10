import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { CLUB_FACTS, Player, SQUAD_PLAYERS } from '../data/clubData';
import { PlayerJerseyVisual } from './UrfaBranding';

type PositionFilter = 'Tümü' | 'Kaleci' | 'Defans' | 'Orta Saha' | 'Forvet';

export const SquadPage: React.FC = () => {
  const [positionFilter, setPositionFilter] = useState<PositionFilter>('Tümü');
  const [query, setQuery] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const positions: PositionFilter[] = ['Tümü', 'Kaleci', 'Defans', 'Orta Saha', 'Forvet'];

  const filteredPlayers = useMemo(() => {
    return SQUAD_PLAYERS.filter((p) => {
      const matchesPos = positionFilter === 'Tümü' || p.position === positionFilter;
      const q = query.trim().toLocaleLowerCase('tr-TR');
      const matchesQuery =
        !q ||
        p.name.toLocaleLowerCase('tr-TR').includes(q) ||
        p.roleDetail.toLocaleLowerCase('tr-TR').includes(q) ||
        String(p.number).includes(q);
      return matchesPos && matchesQuery;
    });
  }, [positionFilter, query]);

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      {/* Üst Başlık Bandı */}
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
                {CLUB_FACTS.season} SEZONU · PROFESYONEL FUTBOL TAKIMI
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                A Takım Kadrosu ve Oyuncu İstatistikleri
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
                TFF resmi kadro listesi ve 2026–2027 sezonu ilk 15 hafta maç performansları. Oyuncu
                kartlarına tıklayarak detaylı istatistik profilini inceleyebilirsiniz.
              </p>
            </div>
            <div className="lg:col-span-4 bg-[#121814] border border-white/10 rounded-lg p-5">
              <p className="text-xs text-neutral-400">Teknik Direktör</p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {CLUB_FACTS.coach}
              </p>
              <p className="text-xs text-[#EAB308] mt-1">
                Kayıtlı Oyuncu: {SQUAD_PLAYERS.length} Futbolcu · {CLUB_FACTS.league}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filtre ve Arama Çubuğu */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2DFD3]">
          <div
            role="tablist"
            aria-label="Mevki Filtresi"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg w-fit"
          >
            {positions.map((pos) => (
              <button
                key={pos}
                type="button"
                role="tab"
                aria-selected={positionFilter === pos}
                onClick={() => setPositionFilter(pos)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  positionFilter === pos
                    ? 'bg-[#0E6B3A] text-white shadow-sm'
                    : 'text-neutral-700 hover:text-[#111512]'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Oyuncu adı veya forma no ara..."
              aria-label="Oyuncu adı veya forma numarası ara"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E2DFD3] rounded-lg focus:outline-none focus:border-[#0E6B3A]"
            />
          </div>
        </div>

        {/* Oyuncu Izgarası */}
        {filteredPlayers.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className="font-display text-2xl font-bold text-[#111512]">
              Aramanızla eşleşen oyuncu bulunamadı
            </p>
            <button
              type="button"
              onClick={() => {
                setPositionFilter('Tümü');
                setQuery('');
              }}
              className="px-4 py-2 text-sm font-semibold bg-[#0E6B3A] text-white rounded-md"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {filteredPlayers.map((player) => (
              <button
                key={player.id}
                type="button"
                onClick={() => setSelectedPlayer(player)}
                className="text-left bg-white border border-[#E2DFD3] rounded-lg overflow-hidden hover:border-[#0E6B3A] transition-colors group focus-visible:outline-2 focus-visible:outline-[#0E6B3A]"
              >
                <PlayerJerseyVisual
                  number={player.number}
                  position={player.position}
                  isKeeper={player.position === 'Kaleci'}
                />
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-neutral-500 font-medium">
                        {player.roleDetail} · {player.nationality}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-[#111512] group-hover:text-[#0E6B3A] transition-colors mt-0.5">
                        {player.name}
                      </h2>
                    </div>
                    <span className="font-display text-3xl font-extrabold text-[#0E6B3A] tabular-nums leading-none">
                      {player.number}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#E2DFD3] text-center">
                    <div>
                      <p className="text-[11px] text-neutral-500">Maç</p>
                      <p className="font-mono text-sm font-semibold text-[#111512] tabular-nums">
                        {player.matches}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-neutral-500">Gol</p>
                      <p className="font-mono text-sm font-semibold text-[#111512] tabular-nums">
                        {player.goals}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-neutral-500">Asist</p>
                      <p className="font-mono text-sm font-semibold text-[#111512] tabular-nums">
                        {player.assists}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-neutral-500">Dakika</p>
                      <p className="font-mono text-sm font-semibold text-[#111512] tabular-nums">
                        {player.minutes}'
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Oyuncu Detay Modalı */}
      {selectedPlayer && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="player-modal-title"
          onClick={() => setSelectedPlayer(null)}
        >
          <div
            className="bg-white border border-[#E2DFD3] rounded-lg max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <PlayerJerseyVisual
                number={selectedPlayer.number}
                position={selectedPlayer.position}
                isKeeper={selectedPlayer.position === 'Kaleci'}
              />
              <button
                type="button"
                onClick={() => setSelectedPlayer(null)}
                aria-label="Kapat"
                className="absolute top-3 right-3 p-2 rounded-md bg-black/75 text-white hover:bg-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#0E6B3A]">
                  {selectedPlayer.position} · Forma #{selectedPlayer.number} · {selectedPlayer.nationality}
                </p>
                <h2 id="player-modal-title" className="font-display text-3xl font-bold text-[#111512] mt-1">
                  {selectedPlayer.name}
                </h2>
                <p className="text-sm text-neutral-600 mt-1">{selectedPlayer.roleDetail}</p>
              </div>

              {selectedPlayer.featuredNote && (
                <p className="text-sm text-[#111512] bg-[#F2F0E8] border border-[#E2DFD3] rounded-md p-3.5">
                  {selectedPlayer.featuredNote}
                </p>
              )}

              <div className="grid grid-cols-4 gap-3 pt-2 border-t border-[#E2DFD3] text-center">
                <div className="p-3 bg-[#FAFAF7] rounded-md">
                  <p className="text-xs text-neutral-500">Maç</p>
                  <p className="font-mono text-lg font-bold text-[#111512] tabular-nums">
                    {selectedPlayer.matches}
                  </p>
                </div>
                <div className="p-3 bg-[#FAFAF7] rounded-md">
                  <p className="text-xs text-neutral-500">Gol</p>
                  <p className="font-mono text-lg font-bold text-[#0E6B3A] tabular-nums">
                    {selectedPlayer.goals}
                  </p>
                </div>
                <div className="p-3 bg-[#FAFAF7] rounded-md">
                  <p className="text-xs text-neutral-500">Asist</p>
                  <p className="font-mono text-lg font-bold text-[#111512] tabular-nums">
                    {selectedPlayer.assists}
                  </p>
                </div>
                <div className="p-3 bg-[#FAFAF7] rounded-md">
                  <p className="text-xs text-neutral-500">Süre</p>
                  <p className="font-mono text-lg font-bold text-[#111512] tabular-nums">
                    {selectedPlayer.minutes}'
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
