import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CLUB_NEWS, NewsArticle } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface NewsPageProps {
  selectedArticle: NewsArticle | null;
  onSelectArticle: (article: NewsArticle | null) => void;
}

type CategoryFilter =
  | 'Tümü'
  | 'Kulüp Gündemi'
  | 'Maç Raporu'
  | 'Yönetim'
  | 'Transfer & Kadro'
  | 'Taraftar';

export const NewsPage: React.FC<NewsPageProps> = ({ selectedArticle, onSelectArticle }) => {
  const [category, setCategory] = useState<CategoryFilter>('Tümü');

  const categories: CategoryFilter[] = [
    'Tümü',
    'Kulüp Gündemi',
    'Maç Raporu',
    'Yönetim',
    'Transfer & Kadro',
    'Taraftar',
  ];

  const filteredNews =
    category === 'Tümü'
      ? CLUB_NEWS
      : CLUB_NEWS.filter((item) => item.category === category);

  if (selectedArticle) {
    return (
      <div className="bg-[#FAFAF7] min-h-screen py-10 lg:py-14">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E6B3A] hover:text-[#094D29] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tüm Haberlere Dön</span>
          </button>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span className="font-semibold text-[#0E6B3A]">{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#111512] leading-tight">
              {selectedArticle.title}
            </h1>

            <p className="text-lg text-neutral-600 leading-relaxed">
              {selectedArticle.excerpt}
            </p>
          </header>

          <div className="rounded-lg overflow-hidden border border-[#E2DFD3]">
            <ResilientImage
              src={selectedArticle.image}
              alt={selectedArticle.title}
              aspectClass="aspect-[16/9]"
            />
          </div>

          <div className="space-y-5 text-base sm:text-lg text-neutral-800 leading-relaxed max-w-2xl">
            {selectedArticle.content.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:text-[#0E6B3A] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      <section className="bg-[#0B0E0C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-14 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#EAB308]">
            RESMİ BASIN & MEDYA MERKEZİ
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Şanlıurfaspor Haberler ve Kulüp Gündemi
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl">
            Maç raporları, antrenman notları, yönetim kurulu açıklamaları ve kadro gelişmeleri.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F0E8] border border-[#E2DFD3] rounded-lg w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0E6B3A] text-white'
                  : 'text-neutral-700 hover:text-[#111512]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#E2DFD3] rounded-lg overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="text-left flex flex-col h-full group focus-visible:outline-2 focus-visible:outline-[#0E6B3A]"
              >
                <div className="overflow-hidden">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    aspectClass="aspect-[16/9]"
                    className="transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#0E6B3A]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#111512] group-hover:text-[#0E6B3A] transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E6B3A]">
                    <span>Devamını Oku</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
