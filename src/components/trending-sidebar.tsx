"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { useMemo } from "react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";

export function TrendingSidebar() {
  const locale = useNewsStore((state) => state.locale);
  const allArticles = useNewsStore((state) => state.articles);
  const articles = useMemo(
    () => allArticles.filter((article) => article.trending).sort((a, b) => b.views - a.views).slice(0, 8),
    [allArticles]
  );
  const t = ui[locale];

  return (
    <aside className="glass rounded-lg p-4 lg:sticky lg:top-24">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-black"><Flame className="h-5 w-5 text-[#E50914]" />{t.trending}</h2>
      <div className="grid gap-3">
        {articles.map((article, index) => (
          <Link href={`/article/${article.slug}`} key={article.id} className="grid grid-cols-[30px_1fr] gap-2 rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10">
            <span className="font-black text-[#E50914]">{index + 1}</span>
            <span className="line-clamp-2 text-sm font-bold leading-6">{article.title[locale]}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
