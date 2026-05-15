"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { articles as staticArticles, categoryImagePools, categoryImages } from "@/data/news";
import { seedComments } from "@/data/comments";
import type { Article, Locale, NewsComment } from "@/types/news";

type DraftArticle = Omit<Article, "id" | "slug" | "publishDate"> & { slug?: string; publishDate?: string };

type NewsState = {
  articles: Article[];
  comments: NewsComment[];
  likedArticles: string[];
  likedComments: string[];
  locale: Locale;
  darkMode: boolean;
  isAdmin: boolean;
  setLocale: (locale: Locale) => void;
  toggleDarkMode: () => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  toggleArticleLike: (articleId: string) => void;
  addComment: (articleId: string, text: string, userName: string, parentId?: string) => void;
  deleteComment: (commentId: string) => void;
  likeComment: (commentId: string) => void;
  reportComment: (commentId: string) => void;
  approveComment: (commentId: string, approved: boolean) => void;
  hideComment: (commentId: string, hidden: boolean) => void;
  addArticle: (article: DraftArticle) => void;
  updateArticle: (articleId: string, patch: Partial<Article>) => void;
  deleteArticle: (articleId: string) => void;
};

function toSlug(input: string) {
  const ascii = input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
  return ascii || `article-${Date.now()}`;
}

function normalizeArticle(article: Article): Article {
  const match = article.id.match(/^art-(\d+)$/);
  const stableSlug = match ? `${article.category}-news-${match[1]}` : article.slug;
  const pool = categoryImagePools[article.category];
  const poolIndex = match ? (Number(match[1]) - 1) % pool.length : 0;
  const shouldRefreshImage =
    article.image.includes("images.unsplash.com") ||
    article.image.endsWith(".svg") ||
    /^\/images\/news\/[a-z-]+\.jpg$/.test(article.image);
  return {
    ...article,
    slug: /[^\x00-\x7F]/.test(article.slug) || article.slug.startsWith("news-") ? stableSlug : article.slug,
    image: shouldRefreshImage ? pool[poolIndex] ?? categoryImages[article.category] : article.image
  };
}

export const useNewsStore = create<NewsState>()(
  persist(
    (set, get) => ({
      articles: staticArticles,
      comments: seedComments,
      likedArticles: [],
      likedComments: [],
      locale: "ta",
      darkMode: false,
      isAdmin: false,
      setLocale: (locale) => set({ locale }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      login: (email, password) => {
        const ok = email.trim().toLowerCase() === "admin@tamilnews.lk" && password === "admin123";
        if (ok) set({ isAdmin: true });
        return ok;
      },
      logout: () => set({ isAdmin: false }),
      toggleArticleLike: (articleId) => {
        const liked = get().likedArticles.includes(articleId);
        set((state) => ({
          likedArticles: liked ? state.likedArticles.filter((id) => id !== articleId) : [...state.likedArticles, articleId],
          articles: state.articles.map((article) =>
            article.id === articleId ? { ...article, likes: Math.max(0, article.likes + (liked ? -1 : 1)) } : article
          )
        }));
      },
      addComment: (articleId, text, userName, parentId) => {
        const comment: NewsComment = {
          id: `comment-${Date.now()}`,
          articleId,
          parentId,
          userName: userName.trim() || "Reader",
          avatar: (userName.trim()[0] || "R").toUpperCase(),
          text,
          timestamp: new Date().toISOString(),
          likes: 0,
          approved: true
        };
        set((state) => ({
          comments: [comment, ...state.comments],
          articles: state.articles.map((article) => article.id === articleId ? { ...article, comments: article.comments + 1 } : article)
        }));
      },
      deleteComment: (commentId) => set((state) => ({ comments: state.comments.filter((comment) => comment.id !== commentId && comment.parentId !== commentId) })),
      likeComment: (commentId) => {
        const liked = get().likedComments.includes(commentId);
        set((state) => ({
          likedComments: liked ? state.likedComments.filter((id) => id !== commentId) : [...state.likedComments, commentId],
          comments: state.comments.map((comment) => comment.id === commentId ? { ...comment, likes: Math.max(0, comment.likes + (liked ? -1 : 1)) } : comment)
        }));
      },
      reportComment: (commentId) => set((state) => ({ comments: state.comments.map((comment) => comment.id === commentId ? { ...comment, reported: true } : comment) })),
      approveComment: (commentId, approved) => set((state) => ({ comments: state.comments.map((comment) => comment.id === commentId ? { ...comment, approved } : comment) })),
      hideComment: (commentId, hidden) => set((state) => ({ comments: state.comments.map((comment) => comment.id === commentId ? { ...comment, hidden } : comment) })),
      addArticle: (article) => {
        const id = `art-custom-${Date.now()}`;
        const titleTa = article.title.ta || article.title.en || "புதிய செய்தி";
        set((state) => ({
          articles: [{
            ...article,
            id,
            slug: article.slug || toSlug(titleTa),
            publishDate: article.publishDate || new Date().toISOString()
          }, ...state.articles]
        }));
      },
      updateArticle: (articleId, patch) => set((state) => ({ articles: state.articles.map((article) => article.id === articleId ? { ...article, ...patch } : article) })),
      deleteArticle: (articleId) => set((state) => ({ articles: state.articles.filter((article) => article.id !== articleId), comments: state.comments.filter((comment) => comment.articleId !== articleId) }))
    }),
    {
      name: "sri-lanka-tamil-news-store",
      version: 4,
      migrate: (persistedState) => {
        const state = persistedState as Partial<NewsState>;
        return {
          ...state,
          articles: (state.articles ?? staticArticles).map(normalizeArticle)
        };
      },
      partialize: (state) => state
    }
  )
);
