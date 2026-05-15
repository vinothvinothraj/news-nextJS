import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Article, Locale } from "@/types/news";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string, locale: Locale = "ta") {
  return new Intl.DateTimeFormat(locale === "ta" ? "ta-LK" : locale === "si" ? "si-LK" : "en-LK", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

export function readingTime(article: Article) {
  const words = article.content.ta.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function articleUrl(slug: string) {
  if (typeof window === "undefined") return `/article/${slug}`;
  return `${window.location.origin}/article/${slug}`;
}

export function categoryPriority(article: Article) {
  return article.category === "sri-lanka" ? 0 : 1;
}
