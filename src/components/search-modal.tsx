"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { Button } from "@/components/ui/button";

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const t = ui[locale];
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return articles.slice(0, 8);
    return articles.filter((article) =>
      [article.title.ta, article.title.en, article.title.si, article.description.ta, article.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    ).slice(0, 10);
  }, [articles, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-black/55 p-3 backdrop-blur-sm sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="glass mx-auto mt-6 max-w-2xl rounded-lg p-3 sm:mt-16 sm:p-4" initial={{ y: -20 }} animate={{ y: 0 }} exit={{ y: -20 }}>
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-zinc-500" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`${t.search}...`}
                className="h-12 min-w-0 flex-1 bg-transparent text-base font-bold outline-none sm:text-lg"
              />
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close search"><X className="h-5 w-5" /></Button>
            </div>
            <div className="mt-4 grid max-h-[60vh] gap-2 overflow-y-auto">
              {results.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`} onClick={onClose} className="rounded-lg border border-[var(--border)] p-3 hover:border-red-400">
                  <div className="text-sm font-black">{article.title[locale]}</div>
                  <p className="mt-1 line-clamp-2 text-xs leading-6 text-zinc-500">{article.description[locale]}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
