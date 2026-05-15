"use client";

import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { LayoutShell } from "@/components/layout-shell";
import { NewsCard } from "@/components/news-card";
import { TrendingSidebar } from "@/components/trending-sidebar";
import type { CategorySlug } from "@/types/news";
import { Button } from "@/components/ui/button";

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  const [visible, setVisible] = useState(9);
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const t = ui[locale];
  const category = categories.find((item) => item.slug === slug);
  const categoryArticles = useMemo(() => articles.filter((article) => article.category === slug), [articles, slug]);
  const featured = categoryArticles[0];

  if (!category) return null;

  return (
    <LayoutShell>
      <section className="container-page mt-5 sm:mt-8">
        <div className="glass rounded-lg p-4 sm:p-6">
          <p className="text-sm font-black uppercase text-[#E50914]">{t.categories}</p>
          <h1 className="mt-2 text-2xl font-black sm:text-5xl">{category.label[locale]}</h1>
          <p className="mt-3 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">{category.description[locale]}</p>
        </div>
      </section>
      <div className="container-page mt-5 grid gap-5 sm:mt-8 lg:grid-cols-[1fr_320px] lg:gap-8">
        <div>
          {featured && <NewsCard article={featured} large />}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryArticles.slice(1, visible).map((article) => <NewsCard key={article.id} article={article} />)}
          </div>
          {visible < categoryArticles.length && (
            <div className="mt-6 text-center">
              <Button onClick={() => setVisible((value) => value + 6)}>Load more</Button>
            </div>
          )}
        </div>
        <TrendingSidebar />
      </div>
    </LayoutShell>
  );
}
