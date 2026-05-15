"use client";

import Link from "next/link";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { BreakingTicker } from "@/components/breaking-ticker";
import { BreakingBanner } from "@/components/breaking-banner";
import { HeroSlider } from "@/components/hero-slider";
import { LayoutShell } from "@/components/layout-shell";
import { LatestNewsSlider } from "@/components/latest-news-slider";
import { NewsCard } from "@/components/news-card";
import { SectionHeading } from "@/components/section-heading";
import { TrendingSidebar } from "@/components/trending-sidebar";
import type { CategorySlug } from "@/types/news";

export function HomePage() {
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const t = ui[locale];

  const section = (title: string, category: CategorySlug, count = 4) => (
    <section className="mt-10">
      <SectionHeading
        title={title}
        action={<Link className="text-sm font-black text-[#E50914]" href={`/category/${category}`}>{t.readMore}</Link>}
      />
      <div className="scrollbar-hide -mx-1.5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1.5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        {articles
          .filter((article) => article.category === category)
          .slice(0, count)
          .map((article) => (
            <div key={article.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <NewsCard article={article} showShareIcons />
            </div>
          ))}
      </div>
    </section>
  );

  return (
    <LayoutShell>
      <BreakingTicker />
      <BreakingBanner />
      <HeroSlider />
      <div className="container-page mt-6 grid gap-6 sm:mt-10 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-8">
        <div>
          <LatestNewsSlider />
          {section(t.world, "world")}
          {section(categories.find((c) => c.slug === "politics")!.label[locale], "politics")}
          {section(categories.find((c) => c.slug === "cinema")!.label[locale], "cinema")}
          {section(categories.find((c) => c.slug === "sports")!.label[locale], "sports")}
          {section(categories.find((c) => c.slug === "technology")!.label[locale], "technology")}
          {section(categories.find((c) => c.slug === "education")!.label[locale], "education")}
          {section(categories.find((c) => c.slug === "health")!.label[locale], "health")}
          {section(categories.find((c) => c.slug === "business")!.label[locale], "business")}
          <section className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2">
            <div className="newsletter-panel rounded-[1.4rem] p-5 sm:p-6">
              <div className="inline-flex rounded-full border border-red-200/70 bg-white/70 px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.24em] text-[#E50914] dark:border-white/10 dark:bg-white/8 dark:text-red-200">
                {t.newsletter}
              </div>
              <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-[2rem]">Sharp headlines, calm inbox.</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                Daily Sri Lanka Tamil headlines delivered in your selected language with a cleaner summary and faster read.
              </p>
              <form className="mt-5 grid gap-3 min-[460px]:grid-cols-[minmax(0,1fr)_auto]">
                <input
                  aria-label="Email"
                  className="h-12 min-w-0 rounded-xl border border-red-200/70 bg-white px-4 text-sm font-semibold text-red-950 outline-none transition placeholder:text-red-300 focus:border-[#E50914] dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50 dark:placeholder:text-red-200/45"
                  placeholder="email@example.com"
                />
                <button className="h-12 rounded-xl bg-[#E50914] px-5 text-sm font-black text-white shadow-lg shadow-red-900/20 transition hover:bg-[#b50710]">
                  {t.subscribe}
                </button>
              </form>
            </div>
            <div className="promo-panel grid min-h-[198px] place-items-center overflow-hidden rounded-[1.4rem] p-6 text-center">
              <div>
                <div className="text-[0.7rem] font-black uppercase tracking-[0.28em] text-[#E50914] dark:text-red-200">Sponsored</div>
                <div className="mt-3 text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Advertisement</div>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">A cleaner brand space with softer contrast for both light and dark themes.</p>
              </div>
            </div>
          </section>
        </div>
        <div className="grid h-fit gap-5 lg:gap-6">
          <TrendingSidebar />
          <SidebarList title={t.mostViewed} articles={articles.slice().sort((a, b) => b.views - a.views).slice(0, 6)} />
          <SidebarList title={t.popular} articles={articles.slice().sort((a, b) => b.likes - a.likes).slice(0, 6)} />
          <SidebarList title={t.videos} articles={articles.filter((article) => article.video).slice(0, 6)} />
          <div className="grid min-h-44 place-items-center rounded-lg border border-dashed border-zinc-300 bg-white/50 text-sm font-black text-zinc-500 dark:bg-zinc-900/50">Advertisement</div>
        </div>
      </div>
    </LayoutShell>
  );
}

function SidebarList({ title, articles }: { title: string; articles: ReturnType<typeof useNewsStore.getState>["articles"] }) {
  const locale = useNewsStore((state) => state.locale);
  return (
    <section className="glass rounded-lg p-4">
      <h2 className="mb-3 text-lg font-black">{title}</h2>
      <div className="grid gap-3">
        {articles.map((article) => (
          <Link key={article.id} href={`/article/${article.slug}`} className="line-clamp-2 text-sm font-bold leading-6 hover:text-[#E50914]">{article.title[locale]}</Link>
        ))}
      </div>
    </section>
  );
}
