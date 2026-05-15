"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { useMemo } from "react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";

export function BreakingTicker() {
  const locale = useNewsStore((state) => state.locale);
  const allArticles = useNewsStore((state) => state.articles);
  const articles = useMemo(
    () =>
      allArticles
        .filter((article) => article.breaking)
        .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
        .slice(0, 8),
    [allArticles]
  );
  const t = ui[locale];
  const tickerItems = [...articles, ...articles];

  if (articles.length === 0) return null;

  return (
    <section className="sticky top-[calc(var(--top-strip-height)+var(--navbar-height))] z-30 mt-0 w-full overflow-hidden border-b border-white/10 bg-zinc-950 text-white">
      <div className="container-page flex min-h-[var(--ticker-height)] items-stretch">
        <div className="flex shrink-0 items-center gap-2 bg-[#E50914] px-3 py-3 text-xs font-black uppercase tracking-[0.18em] sm:px-4 sm:text-sm">
          <Zap className="h-4 w-4 animate-pulse" />
          {t.breaking}
        </div>
        <div className="flex min-w-0 flex-1 items-center overflow-hidden px-3 sm:px-4">
          <div className="ticker-marquee text-xs font-semibold sm:text-sm">
            {tickerItems.map((article, index) => (
              <Link key={`${article.id}-${index}`} href={`/article/${article.slug}`} className="ticker-pill hover:text-red-200">
                <span className="inline-block h-2 w-2 rounded-full bg-[#E50914]" />
                <span>{article.title[locale]}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
