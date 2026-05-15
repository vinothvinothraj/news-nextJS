"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Eye, MessageCircle, User } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { formatDate, readingTime } from "@/lib/utils";
import { Comments } from "@/components/comments";
import { LayoutShell } from "@/components/layout-shell";
import { LikeButton } from "@/components/like-button";
import { NewsCard } from "@/components/news-card";
import { ShareButtons } from "@/components/share-buttons";
import { TrendingSidebar } from "@/components/trending-sidebar";

export function ArticlePage({ slug }: { slug: string }) {
  const [progress, setProgress] = useState(0);
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const article = articles.find((item) => item.slug === slug);
  const t = ui[locale];
  const category = article ? categories.find((item) => item.slug === article.category) : undefined;
  const related = useMemo(() => article ? articles.filter((item) => item.category === article.category && item.id !== article.id).slice(0, 4) : [], [article, articles]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!article) {
    return (
      <LayoutShell>
        <div className="container-page py-20 text-center">
          <h1 className="text-3xl font-black">Article not found</h1>
          <Link href="/" className="mt-4 inline-flex text-[#E50914]">Back home</Link>
        </div>
      </LayoutShell>
    );
  }

  return (
    <LayoutShell>
      <div className="fixed left-0 top-0 z-50 h-1 bg-[#E50914]" style={{ width: `${progress}%` }} />
      <article className="article-container mt-4 grid gap-5 sm:mt-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#E50914] px-3 py-1 text-xs font-black text-white">{category?.label[locale]}</span>
            {article.breaking && <span className="rounded bg-zinc-950 px-3 py-1 text-xs font-black text-white">{t.breaking}</span>}
          </div>
          <h1 className="max-w-5xl text-2xl font-black leading-tight sm:text-5xl xl:text-6xl">{article.title[locale]}</h1>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-lg sm:leading-8">{article.description[locale]}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-zinc-500 sm:mt-5 sm:gap-4 sm:text-sm">
            <span className="inline-flex items-center gap-2"><User className="h-4 w-4" />{article.author}</span>
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" />{formatDate(article.publishDate, locale)}</span>
            <span>{readingTime(article)} min read</span>
            <span className="inline-flex items-center gap-2"><Eye className="h-4 w-4" />{article.views.toLocaleString()}</span>
            <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" />{article.comments}</span>
          </div>
          <div className="mt-4 flex min-w-0 flex-wrap items-center gap-3 sm:mt-5">
            <LikeButton articleId={article.id} />
            <ShareButtons article={article} />
          </div>
          <div className="relative mt-5 aspect-[4/3] max-h-[620px] overflow-hidden rounded-lg bg-zinc-950 sm:mt-7 sm:aspect-[16/9]">
            <Image src={article.image} alt={article.title[locale]} fill priority className="object-cover" sizes="(min-width: 1280px) 1040px, calc(100vw - 24px)" />
          </div>
          <div className="tamil-copy mt-6 max-w-4xl whitespace-pre-line text-base sm:mt-8 sm:text-lg">{article.content[locale]}</div>
          <section className="mt-10">
            <h2 className="mb-4 text-2xl font-black">{t.related}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((item) => <NewsCard key={item.id} article={item} />)}
            </div>
          </section>
          <Comments articleId={article.id} />
        </div>
        <TrendingSidebar />
      </article>
    </LayoutShell>
  );
}
