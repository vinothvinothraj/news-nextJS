"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useNewsStore } from "@/store/news-store";
import { cn } from "@/lib/utils";

export function LikeButton({ articleId, compact = false }: { articleId: string; compact?: boolean }) {
  const article = useNewsStore((state) => state.articles.find((item) => item.id === articleId));
  const liked = useNewsStore((state) => state.likedArticles.includes(articleId));
  const toggle = useNewsStore((state) => state.toggleArticleLike);

  if (!article) return null;

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={(event) => {
        event.preventDefault();
        toggle(articleId);
      }}
      className={cn("inline-flex items-center gap-2 rounded-lg border border-red-200/80 bg-[var(--soft)] font-bold text-red-900 dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50", compact ? "px-2 py-1 text-xs" : "px-3 py-2 text-sm")}
      aria-pressed={liked}
      aria-label="Like article"
    >
      <Heart className={cn("h-4 w-4", liked && "fill-[#E50914] text-[#E50914]")} />
      {article.likes}
    </motion.button>
  );
}
