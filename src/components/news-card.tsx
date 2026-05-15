"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, MessageCircle } from "lucide-react";
import { FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import type { Article } from "@/types/news";
import { categories } from "@/data/categories";
import { useNewsStore } from "@/store/news-store";
import { formatDate } from "@/lib/utils";
import { LikeButton } from "@/components/like-button";

export function NewsCard({ article, large = false, showShareIcons = false }: { article: Article; large?: boolean; showShareIcons?: boolean }) {
  const locale = useNewsStore((state) => state.locale);
  const category = categories.find((item) => item.slug === article.category);

  return (
    <motion.article whileHover={{ y: -4 }} className="glass flex h-full min-h-[100%] flex-col overflow-hidden rounded-[1.15rem]">
      <Link href={`/article/${article.slug}`} className="flex h-full flex-col">
        <div className={large ? "relative aspect-[16/10] sm:aspect-[16/8.8]" : "relative aspect-[16/10] sm:aspect-[16/8.8]"}>
          <Image src={article.image} alt={article.title[locale]} fill className="object-cover" sizes={large ? "(max-width: 640px) 90vw, 600px" : "(max-width: 640px) 90vw, 360px"} />
          <div className="absolute left-3 top-3 flex gap-2">
            {article.breaking && <span className="rounded bg-[#E50914] px-2 py-1 text-xs font-black text-white">LIVE</span>}
            {article.video && <span className="rounded bg-black/75 px-2 py-1 text-xs font-black text-white">VIDEO</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#E50914] sm:text-xs">
            <span>{category?.label[locale]}</span>
            <span className="text-zinc-400">&bull;</span>
            <time className="text-zinc-500">{formatDate(article.publishDate, locale)}</time>
          </div>
          <h3 className={large ? "line-clamp-2 text-[0.96rem] font-black leading-snug sm:text-lg" : "line-clamp-2 text-[0.92rem] font-black leading-snug sm:text-[0.95rem]"}>
            {article.title[locale]}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-[0.76rem] leading-[1.35rem] text-zinc-600 dark:text-zinc-300 sm:text-[0.84rem] sm:leading-6">
            {article.description[locale]}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-zinc-500 sm:text-xs">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />{article.views.toLocaleString()}</span>
              <span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />{article.comments}</span>
            </div>
            <div className="flex items-center gap-2">
              {showShareIcons && (
                <>
                  <button type="button" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white sm:h-8 sm:w-8" aria-label="WhatsApp share option" onClick={(event) => event.preventDefault()}>
                    <FaWhatsapp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <button type="button" className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#b50710] text-white sm:h-8 sm:w-8" aria-label="X share option" onClick={(event) => event.preventDefault()}>
                    <FaXTwitter className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                </>
              )}
              <LikeButton articleId={article.id} compact />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
