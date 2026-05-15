"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Flame, Radio } from "lucide-react";
import { motion } from "framer-motion";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";

export function BreakingBanner() {
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const t = ui[locale];
  const breakingArticles = articles
    .filter((article) => article.breaking)
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  const lead = breakingArticles[0] ?? articles[0];
  const side = breakingArticles.filter((article) => article.id !== lead.id).slice(0, 3);

  if (!lead) return null;

  return (
    <section className="container-page mt-4 sm:mt-5">
      <div className="overflow-hidden rounded-lg bg-zinc-950 text-white shadow-2xl shadow-red-950/20">
        <div className="grid lg:grid-cols-[1.25fr_.75fr]">
          <Link href={`/article/${lead.slug}`} className="relative min-h-[360px] overflow-hidden sm:min-h-[390px]">
            <Image src={lead.image} alt={lead.title[locale]} fill priority className="object-cover opacity-75" sizes="820px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded bg-[#E50914] px-3 py-1 text-xs font-black uppercase tracking-wide">
                <Radio className="h-4 w-4" /> {t.breaking}
              </div>
              <h1 className="max-w-3xl text-2xl font-black leading-tight sm:text-5xl">{lead.title[locale]}</h1>
              <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-7 text-zinc-100 sm:text-base">{lead.description[locale]}</p>
              <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#E50914] px-4 text-sm font-black text-white">
                {t.readMore}
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.span>
              </span>
            </div>
          </Link>
          <div className="grid gap-2 bg-gradient-to-br from-[#E50914] to-zinc-950 p-3 sm:p-4">
            <div className="flex items-center gap-2 px-2 py-1 text-sm font-black uppercase">
              <Flame className="h-5 w-5" /> Sri Lanka priority
            </div>
            {side.map((article) => (
              <Link key={article.id} href={`/article/${article.slug}`} className="rounded-lg border border-white/15 bg-white/10 p-3 transition hover:bg-white/18 sm:p-4">
                <div className="text-xs font-black text-red-100">{t.breaking}</div>
                <h2 className="mt-2 line-clamp-2 text-base font-black leading-7">{article.title[locale]}</h2>
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-zinc-100">{article.description[locale]}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
