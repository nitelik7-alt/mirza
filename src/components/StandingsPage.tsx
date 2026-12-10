import React, { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { CLUB_FACTS, FIXTURES_AND_RESULTS, LEAGUE_STANDINGS } from '../data/clubData';

type MatchFilter = 'all' | 'upcoming' | 'completed';

export const StandingsPage: React.FC = () => {
  const [matchFilter, setMatchFilter] = useState<MatchFilter>('all');

  const visibleMatches = FIXTURES_AND_RESULTS.filter((m) => {
    if (matchFilter === 'all') return true;
    return m.status === matchFilter;
  });

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      {/* Başlık */}
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
                {CLUB_FACTS.league.toUpperCase()} · {CLUB_FACTS.season} SEZONU
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                Puan Durumu, Fikstür ve Maç Sonuçları
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
                Türkiye Futbol Federasyonu 15. hafta sonu resmi puan cetveli ve ilk devre kapanış
                karşılaşmaları.
              </p>
            </div>
            <div className="bg-[#121814] border border-white/10 rounded-lg px-5 py-4 shrink-0">
              <p className="text-xs text-neutral-400">Şanlıurfaspor Güncel Konum</p>
              <p className="font-display text-2xl font-bold text-[#EAB308] tabular-nums mt-0.5">
                5. Sıra · 31 Puan
              </p>
              <p className="text-xs text-neutral-300 tabular-nums mt-0.5">
                15 Maç · 9G 4B 2M · 34:17 (+17)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Puan Durumu Tablosu */}
        <div className="bg-white border border-[#E2DFD3] rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#111512]">
              Nesine 2. Lig Beyaz Grup Puan Cetveli (15. Hafta)
            </h2>
            <p className="text-xs text-neutral-500">
              Kaynak: TFF Resmi Verileri · Aralık 2026
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F2F0E8] border-b border-[#E2DFD3] text-xs font-semibold text-neutral-600">
                  <th className="py-3 px-4 w-12">#</th>
                  <th className="py-3 px-4">Takım</th>
                  <th className="py-3 px-3 text-center">O</th>
                  <th className="py-3 px-3 text-center">G</th>
                  <th className="py-3 px-3 text-center">B</th>
                  <th className="py-3 px-3 text-center">M</th>
                  <th className="py-3 px-3 text-center hidden sm:table-cell">A</th>
                  <th className="py-3 px-3 text-center hidden sm:table-cell">Y</th>
                  <th className="py-3 px-3 text-center">AV</th>
                  <th className="py-3 px-4 text-right">P</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DFD3] text-sm">
                {LEAGUE_STANDINGS.map((row) => {
                  const isChampionZone = row.rank === 1;
                  const isPlayoffZone = row.rank >= 2 && row.rank <= 6;
                  const isRelegationZone = row.rank >= 16;

                  return (
                    <tr
                      key={row.team}
                      className={
                        row.isUrfa
                          ? 'bg-[#0E6B3A]/10 font-semibold text-[#111512]'
                          : 'hover:bg-[#FAFAF7] text-neutral-800'
                      }
                    >
                      <td className="py-3 px-4 font-mono tabular-nums">
                        <span
                          className={
                            isChampionZone
                              ? 'text-[#0E6B3A] font-bold'
                              : isPlayoffZone
                              ? 'text-[#C98A04] font-semibold'
                              : isRelegationZone
                              ? 'text-red-700 font-semibold'
                              : 'text-neutral-500'
                          }
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className={row.isUrfa ? 'text-[#0E6B3A] font-bold' : ''}>
                            {row.team}
                          </span>
                          {row.note && (
                            <span className="text-[11px] text-neutral-500 font-normal hidden md:inline">
                              {row.note}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">{row.played}</td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">{row.won}</td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">{row.drawn}</td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">{row.lost}</td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums hidden sm:table-cell">
                        {row.gf}
                      </td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums hidden sm:table-cell">
                        {row.ga}
                      </td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">
                        {row.gd > 0 ? `+${row.gd}` : row.gd}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-[#111512]">
                        {row.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-[#FAFAF7] border-t border-[#E2DFD3] flex flex-wrap items-center gap-6 text-xs text-neutral-600">
            <span>1. Sıra: Doğrudan TFF 1. Lig</span>
            <span aria-hidden="true">·</span>
            <span>2. – 6. Sıra: Play-Off Hattı</span>
            <span aria-hidden="true">·</span>
            <span>16. – 18. Sıra: Küme Düşme Hattı</span>
            <span aria-hidden="true">·</span>
            <span className="text-neutral-500">
              Not: Disiplin ve lisans kararları gereği bazı kulüplerin silinen ceza puanları tabloya
              yansıtılmıştır.
            </span>
          </div>
        </div>

        {/* Fikstür ve Sonuçlar */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-[#111512]">
              Fikstür ve Son Maçlar
            </h2>

            <div className="flex items-center gap-1 p-1 bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg w-fit">
              {(
                [
                  ['all', 'Tümü'],
                  ['upcoming', 'Gelecek Maçlar'],
                  ['completed', 'Sonuçlananlar'],
                ] as [MatchFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMatchFilter(key)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    matchFilter === key
                      ? 'bg-[#0E6B3A] text-white'
                      : 'text-neutral-700 hover:text-[#111512]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleMatches.map((match) => (
              <div
                key={match.id}
                className="bg-white border border-[#E2DFD3] rounded-lg p-6 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-semibold text-[#0E6B3A]">
                    {match.competition} · {match.weekLabel}
                  </span>
                  <span className="font-medium">
                    {match.status === 'upcoming' ? 'Yaklaşan Maç' : 'Maç Sonucu'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2">
                  <div className="flex-1">
                    <p
                      className={`font-display text-xl font-bold ${
                        match.homeTeam.includes('Şanlıurfaspor') ? 'text-[#0E6B3A]' : 'text-[#111512]'
                      }`}
                    >
                      {match.homeTeam}
                    </p>
                    <p
                      className={`font-display text-xl font-bold mt-1 ${
                        match.awayTeam.includes('Şanlıurfaspor') ? 'text-[#0E6B3A]' : 'text-[#111512]'
                      }`}
                    >
                      {match.awayTeam}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    {match.status === 'completed' ? (
                      <div className="bg-[#0B0E0C] text-white font-mono text-2xl font-bold px-4 py-2 rounded-md tabular-nums">
                        {match.homeScore} — {match.awayScore}
                      </div>
                    ) : (
                      <div className="bg-[#F2F0E8] border border-[#E2DFD3] text-[#111512] font-mono text-lg font-bold px-4 py-2 rounded-md tabular-nums">
                        {match.time}
                      </div>
                    )}
                  </div>
                </div>

                {match.summary && (
                  <p className="text-sm text-neutral-600 leading-relaxed">{match.summary}</p>
                )}

                <div className="pt-3 border-t border-[#E2DFD3] flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0E6B3A]" />
                    <span>{match.date} · {match.time}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{match.venue}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
