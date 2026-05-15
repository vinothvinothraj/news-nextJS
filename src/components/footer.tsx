"use client";

import Link from "next/link";
import { categories } from "@/data/categories";
import { useNewsStore } from "@/store/news-store";

export function Footer() {
  const locale = useNewsStore((state) => state.locale);

  return (
    <footer className="footer-shell mt-14 pb-24 pt-10 md:pb-10">
      <div className="container-page grid gap-6 md:grid-cols-[1.2fr_2fr] md:gap-8">
        <div>
          <div className="text-2xl font-black tracking-tight sm:text-[2.1rem]">Ilankai Tamil News</div>
          <p className="mt-3 max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-300">
            Sri Lanka Tamil news first, with local updates, public service journalism, and multilingual reading support.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-3 sm:gap-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              className="rounded-xl border border-[var(--border)] bg-white/65 p-3 text-sm font-semibold shadow-[0_10px_24px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-red-300 hover:bg-white dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
              href={`/category/${category.slug}`}
            >
              {category.label[locale]}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
