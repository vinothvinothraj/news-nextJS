"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { Button } from "@/components/ui/button";

export function HeroSlider() {
  const locale = useNewsStore((state) => state.locale);
  const allArticles = useNewsStore((state) => state.articles);
  const articles = useMemo(() => allArticles.filter((article) => article.featured || article.breaking).slice(0, 6), [allArticles]);
  const [index, setIndex] = useState(0);
  const article = articles[index] ?? articles[0];
  const t = ui[locale];
  const count = useMemo(() => Math.max(articles.length, 1), [articles.length]);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % count), 4500);
    return () => window.clearInterval(timer);
  }, [count]);

  if (!article) return null;

  return (
    <section className="container-page mt-4 grid gap-4 lg:mt-5 lg:grid-cols-[1.7fr_1fr] lg:gap-5">
      <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-zinc-950 text-white sm:min-h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div key={article.id} initial={{ opacity: 0.4, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="absolute inset-0">
            <Image src={article.image} alt={article.title[locale]} fill priority className="object-cover opacity-75" sizes="900px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
              <span className="mb-3 inline-flex rounded bg-[#E50914] px-3 py-1 text-xs font-black uppercase">{t.editorPicks}</span>
              <h1 className="max-w-3xl text-2xl font-black leading-tight sm:text-5xl">{article.title[locale]}</h1>
              <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-7 text-zinc-100 sm:mt-4 sm:text-base">{article.description[locale]}</p>
              <Link href={`/article/${article.slug}`} className="mt-5 inline-flex rounded-lg bg-white px-4 py-3 text-sm font-black text-zinc-950 hover:bg-red-50">{t.readMore}</Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute right-3 top-3 flex gap-2 sm:right-4 sm:top-4">
          <Button variant="secondary" size="icon" onClick={() => setIndex((index - 1 + count) % count)} aria-label="Previous"><ChevronLeft className="h-4 w-4" /></Button>
          <Button variant="secondary" size="icon" onClick={() => setIndex((index + 1) % count)} aria-label="Next"><ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
      <div className="grid gap-4">
        {articles.slice(1, 4).map((item) => (
          <Link key={item.id} href={`/article/${item.slug}`} className="glass grid grid-cols-[92px_1fr] gap-3 rounded-lg p-3 hover:border-red-300 sm:grid-cols-[118px_1fr]">
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image src={item.image} alt={item.title[locale]} fill className="object-cover" sizes="120px" />
            </div>
            <div>
              <span className="text-xs font-black text-[#E50914]">{item.breaking ? t.breaking : t.trending}</span>
              <h3 className="mt-2 line-clamp-3 text-sm font-black leading-6">{item.title[locale]}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
