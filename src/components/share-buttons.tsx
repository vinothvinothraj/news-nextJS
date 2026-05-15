"use client";

import { Copy, Facebook, Send, Share2 } from "lucide-react";
import { FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import type { Article } from "@/types/news";
import { articleUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ShareButtons({ article, vertical = false }: { article: Article; vertical?: boolean }) {
  const url = articleUrl(article.slug);
  const text = encodeURIComponent(article.title.ta);
  const encodedUrl = encodeURIComponent(url);

  const shareNative = async () => {
    if (navigator.share) {
      await navigator.share({ title: article.title.ta, text: article.description.ta, url });
    }
  };

  return (
    <div className={vertical ? "flex flex-col gap-2" : "scrollbar-hide flex max-w-full gap-2 overflow-x-auto pb-1"}>
      <a className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-white" href={`https://wa.me/?text=${text}%20${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp"><FaWhatsapp /></a>
      <a className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><Facebook className="h-4 w-4" /></a>
      <a className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500 text-white" href={`https://t.me/share/url?url=${encodedUrl}&text=${text}`} target="_blank" rel="noreferrer" aria-label="Share on Telegram"><Send className="h-4 w-4" /></a>
      <a className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-950 text-white" href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`} target="_blank" rel="noreferrer" aria-label="Share on X"><FaXTwitter /></a>
      <Button variant="secondary" size="icon" onClick={() => navigator.clipboard.writeText(url)} aria-label="Copy article link"><Copy className="h-4 w-4" /></Button>
      <Button variant="secondary" size="icon" onClick={shareNative} aria-label="Native share"><Share2 className="h-4 w-4" /></Button>
    </div>
  );
}
