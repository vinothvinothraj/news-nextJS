"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BarChart3,
  CheckCircle2,
  Eye,
  Heart,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Newspaper,
  Shield,
  Trash2,
  TrendingUp
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import { categoryImages } from "@/data/news";
import { useNewsStore } from "@/store/news-store";
import type { Article, CategorySlug } from "@/types/news";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const articleSchema = z.object({
  title: z.string().min(4),
  description: z.string().min(10),
  content: z.string().min(20),
  category: z.string(),
  image: z.string().min(1),
  author: z.string().min(2),
  views: z.coerce.number().min(0),
  likes: z.coerce.number().min(0),
  featured: z.boolean().optional(),
  breaking: z.boolean().optional(),
  trending: z.boolean().optional(),
  video: z.boolean().optional()
});

type LoginForm = z.infer<typeof loginSchema>;
type ArticleForm = z.infer<typeof articleSchema>;
type AdminTab = "overview" | "articles" | "comments" | "likes";

const defaultImage = categoryImages["sri-lanka"];
const adminTabs = [
  ["overview", "Dashboard", BarChart3],
  ["articles", "Articles", Newspaper],
  ["comments", "Comments", MessageSquare],
  ["likes", "Like Analytics", Heart]
] as const;

const inputClass = "h-11 rounded-lg border border-red-100 bg-white px-3 text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-[#E50914] focus:ring-2 focus:ring-red-100 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:ring-red-950";
const textAreaClass = "rounded-lg border border-red-100 bg-white p-3 text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-[#E50914] focus:ring-2 focus:ring-red-100 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:ring-red-950";

export function AdminPage() {
  const locale = useNewsStore((state) => state.locale);
  const isAdmin = useNewsStore((state) => state.isAdmin);
  const login = useNewsStore((state) => state.login);
  const logout = useNewsStore((state) => state.logout);
  const t = ui[locale];

  if (!isAdmin) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#fffafa] p-4 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
        <section className="w-full max-w-md rounded-lg border border-red-100 bg-white p-6 shadow-2xl shadow-red-950/10 dark:border-white/10 dark:bg-zinc-900">
          <Link href="/" className="text-sm font-black text-[#E50914]">Back to site</Link>
          <h1 className="mt-4 text-3xl font-black">{t.admin} {t.login}</h1>
          <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">Demo credentials: admin@tamilnews.lk / admin123</p>
          <LoginFormView onSubmit={(data) => login(data.email, data.password)} />
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffafa] text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <AdminDashboard onLogout={logout} logoutLabel={t.logout} />
    </main>
  );
}

function LoginFormView({ onSubmit }: { onSubmit: (data: LoginForm) => boolean }) {
  const [error, setError] = useState("");
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@tamilnews.lk", password: "admin123" }
  });

  return (
    <form
      className="mt-5 grid gap-3"
      onSubmit={form.handleSubmit((data) => {
        const ok = onSubmit(data);
        if (!ok) setError("Invalid admin credentials");
      })}
    >
      <input className={inputClass} {...form.register("email")} />
      <input type="password" className={inputClass} {...form.register("password")} />
      {error && <p className="text-sm font-bold text-[#E50914]">{error}</p>}
      <Button type="submit">Login</Button>
    </form>
  );
}

function AdminDashboard({ onLogout, logoutLabel }: { onLogout: () => void; logoutLabel: string }) {
  const [tab, setTab] = useState<AdminTab>("overview");
  const articles = useNewsStore((state) => state.articles);
  const comments = useNewsStore((state) => state.comments);
  const totalLikes = articles.reduce((sum, article) => sum + article.likes, 0);
  const mostViewed = articles.slice().sort((a, b) => b.views - a.views)[0];
  const trending = articles.find((article) => article.trending) ?? articles[0];

  return (
    <div className="min-h-screen lg:pl-72">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 border-r border-red-100 bg-white p-4 shadow-2xl shadow-red-950/8 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/95 lg:flex lg:flex-col">
        <Link href="/" className="flex items-center gap-3 rounded-lg p-2 hover:bg-red-50 dark:hover:bg-white/5">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#E50914] text-lg font-black text-white">IT</span>
          <span>
            <span className="block text-lg font-black">Tamil News</span>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Admin control center</span>
          </span>
        </Link>

        <nav className="mt-6 grid gap-2" aria-label="Admin sections">
          {adminTabs.map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-black transition",
                tab === key
                  ? "bg-[#E50914] text-white shadow-lg shadow-red-900/20"
                  : "text-zinc-700 hover:bg-red-50 hover:text-[#E50914] dark:text-zinc-300 dark:hover:bg-white/5"
              )}
            >
              <Icon className="h-5 w-5" />{label}
            </button>
          ))}
        </nav>

        <div className="mt-6 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-950/20">
          <div className="text-xs font-black uppercase text-[#E50914]">Today</div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div><div className="text-2xl font-black">{articles.length}</div><div className="text-zinc-500 dark:text-zinc-400">Articles</div></div>
            <div><div className="text-2xl font-black">{comments.length}</div><div className="text-zinc-500 dark:text-zinc-400">Comments</div></div>
          </div>
        </div>

        <div className="mt-auto grid gap-3">
          <LanguageSwitcher />
          <Button variant="secondary" onClick={onLogout}><LogOut className="h-4 w-4" />{logoutLabel}</Button>
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-red-100 bg-[#fffafa]/92 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/90">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 xl:px-8">
          <div>
            <div className="flex items-center gap-2 text-sm font-black text-[#E50914]"><LayoutDashboard className="h-4 w-4" />Admin Panel</div>
            <h1 className="text-xl font-black sm:text-2xl">{adminTabs.find(([key]) => key === tab)?.[1]}</h1>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <div className="hidden sm:block lg:hidden"><LanguageSwitcher /></div>
            <Button className="lg:hidden" variant="secondary" size="sm" onClick={onLogout}><LogOut className="h-4 w-4" />{logoutLabel}</Button>
          </div>
          <nav className="scrollbar-hide flex w-full gap-2 overflow-x-auto lg:hidden" aria-label="Admin sections">
            {adminTabs.map(([key, label, Icon]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={cn(
                  "inline-flex min-w-max items-center gap-2 rounded-lg px-3 py-2 text-sm font-black",
                  tab === key ? "bg-[#E50914] text-white" : "border border-red-100 bg-white text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
                )}
              >
                <Icon className="h-4 w-4" />{label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section className="min-w-0 px-3 py-4 sm:px-6 sm:py-5 xl:px-8">
        {tab === "overview" && (
          <div className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Stat title="Total articles" value={articles.length} icon={<Newspaper />} />
              <Stat title="Total comments" value={comments.length} icon={<MessageSquare />} />
              <Stat title="Total likes" value={totalLikes} icon={<Heart />} />
              <Stat title="Most viewed" value={mostViewed?.views ?? 0} icon={<Eye />} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title="Most viewed article"><p className="font-black">{mostViewed?.title.ta}</p></Panel>
              <Panel title="Trending article"><p className="font-black">{trending?.title.ta}</p></Panel>
              <Panel title="Recent comments">
                <div className="grid gap-2">{comments.slice(0, 6).map((comment) => <p key={comment.id} className="rounded-lg border border-red-100 bg-red-50/45 p-2 text-sm dark:border-white/10 dark:bg-zinc-950">{comment.text}</p>)}</div>
              </Panel>
              <Panel title="Category statistics">
                <div className="grid gap-2">{categories.map((category) => <div key={category.slug} className="flex justify-between rounded-lg border border-red-100 bg-red-50/45 p-2 text-sm font-bold dark:border-white/10 dark:bg-zinc-950"><span>{category.label.ta}</span><span>{articles.filter((a) => a.category === category.slug).length}</span></div>)}</div>
              </Panel>
            </div>
          </div>
        )}
        {tab === "articles" && <ArticleManagement />}
        {tab === "comments" && <CommentManagement />}
        {tab === "likes" && <LikeAnalytics />}
      </section>
    </div>
  );
}

function Stat({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-red-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-[#E50914] dark:bg-red-950/30">{icon}</div>
      <div className="text-sm font-bold text-zinc-500 dark:text-zinc-400">{title}</div>
      <div className="mt-1 text-3xl font-black">{value.toLocaleString()}</div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-red-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-black text-zinc-950 dark:text-white">{title}</h2>
      {children}
    </section>
  );
}

function ArticleManagement() {
  const articles = useNewsStore((state) => state.articles);
  const addArticle = useNewsStore((state) => state.addArticle);
  const updateArticle = useNewsStore((state) => state.updateArticle);
  const deleteArticle = useNewsStore((state) => state.deleteArticle);
  const [editing, setEditing] = useState<Article | null>(null);
  const form = useForm<ArticleForm>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: "",
      description: "",
      content: "",
      category: "sri-lanka",
      image: defaultImage,
      author: "Admin",
      views: 0,
      likes: 0,
      featured: false,
      breaking: false,
      trending: false,
      video: false
    }
  });

  const loadEdit = (article: Article) => {
    setEditing(article);
    form.reset({
      title: article.title.ta,
      description: article.description.ta,
      content: article.content.ta,
      category: article.category,
      image: article.image,
      author: article.author,
      views: article.views,
      likes: article.likes,
      featured: article.featured,
      breaking: article.breaking,
      trending: article.trending,
      video: article.video
    });
  };

  const submit = (data: ArticleForm) => {
    const payload = {
      title: { ta: data.title, en: `${data.title} - admin translation`, si: `${data.title} - Sinhala` },
      description: { ta: data.description, en: data.description, si: data.description },
      content: { ta: data.content, en: data.content, si: data.content },
      category: data.category as CategorySlug,
      tags: ["admin", "tamil"],
      image: data.image,
      author: data.author,
      views: data.views,
      likes: data.likes,
      comments: editing?.comments ?? 0,
      featured: !!data.featured,
      breaking: !!data.breaking,
      trending: !!data.trending,
      video: !!data.video
    };
    if (editing) updateArticle(editing.id, payload);
    else addArticle(payload);
    setEditing(null);
    form.reset({
      title: "",
      description: "",
      content: "",
      category: "sri-lanka",
      image: defaultImage,
      author: "Admin",
      views: 0,
      likes: 0,
      featured: false,
      breaking: false,
      trending: false,
      video: false
    });
  };

  return (
    <div className="grid gap-5">
      <Panel title={editing ? "Edit article" : "Add new article"}>
        <form className="grid gap-3" onSubmit={form.handleSubmit(submit)}>
          <input placeholder="Tamil title" className={inputClass} {...form.register("title")} />
          <textarea placeholder="Description" className={cn(textAreaClass, "min-h-20")} {...form.register("description")} />
          <textarea placeholder="Full content" className={cn(textAreaClass, "min-h-32")} {...form.register("content")} />
          <div className="grid gap-3 md:grid-cols-2">
            <select className={inputClass} {...form.register("category")}>
              {categories.map((category) => <option key={category.slug} value={category.slug}>{category.label.ta}</option>)}
            </select>
            <input placeholder="Image path or URL" className={inputClass} {...form.register("image")} />
            <input placeholder="Author" className={inputClass} {...form.register("author")} />
            <input type="number" placeholder="Views" className={inputClass} {...form.register("views")} />
            <input type="number" placeholder="Likes" className={inputClass} {...form.register("likes")} />
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-bold">
            {(["featured", "breaking", "trending", "video"] as const).map((key) => (
              <label key={key} className="inline-flex items-center gap-2 rounded-lg border border-red-100 bg-red-50/45 px-3 py-2 dark:border-white/10 dark:bg-zinc-950">
                <input type="checkbox" {...form.register(key)} />{key}
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">{editing ? "Update article" : "Add article"}</Button>
            {editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); form.reset(); }}>Cancel edit</Button>}
          </div>
        </form>
      </Panel>

      <Panel title="Manage articles">
        <div className="grid gap-3">
          {articles.slice(0, 60).map((article) => (
            <div key={article.id} className="grid gap-3 rounded-lg border border-red-100 bg-red-50/35 p-3 dark:border-white/10 dark:bg-zinc-950 lg:grid-cols-[1fr_auto]">
              <div>
                <h3 className="font-black">{article.title.ta}</h3>
                <p className="mt-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">{article.category} | views {article.views} | likes {article.likes}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(["breaking", "featured", "trending"] as const).map((flag) => <Button key={flag} size="sm" variant={article[flag] ? "primary" : "secondary"} onClick={() => updateArticle(article.id, { [flag]: !article[flag] })}>{flag}</Button>)}
                <Button size="sm" variant="secondary" onClick={() => loadEdit(article)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => deleteArticle(article.id)}><Trash2 className="h-4 w-4" />Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function CommentManagement() {
  const comments = useNewsStore((state) => state.comments);
  const approveComment = useNewsStore((state) => state.approveComment);
  const hideComment = useNewsStore((state) => state.hideComment);
  const deleteComment = useNewsStore((state) => state.deleteComment);

  return (
    <Panel title="Comment management">
      <div className="grid gap-3">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-lg border border-red-100 bg-red-50/35 p-3 dark:border-white/10 dark:bg-zinc-950">
            <div className="flex flex-wrap justify-between gap-2">
              <strong>{comment.userName}</strong>
              <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">likes {comment.likes} {comment.reported ? "| reported" : ""}</span>
            </div>
            <p className="mt-2 text-sm leading-7">{comment.text}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant={comment.approved === false ? "secondary" : "primary"} onClick={() => approveComment(comment.id, comment.approved === false)}><CheckCircle2 className="h-4 w-4" />Approve</Button>
              <Button size="sm" variant="secondary" onClick={() => hideComment(comment.id, !comment.hidden)}><Shield className="h-4 w-4" />{comment.hidden ? "Show" : "Hide"}</Button>
              <Button size="sm" variant="danger" onClick={() => deleteComment(comment.id)}><Trash2 className="h-4 w-4" />Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function LikeAnalytics() {
  const articles = useNewsStore((state) => state.articles);
  const sorted = useMemo(() => articles.slice().sort((a, b) => b.likes - a.likes).slice(0, 12), [articles]);
  const max = Math.max(...sorted.map((article) => article.likes), 1);

  return (
    <Panel title="Like analytics">
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <Stat title="Total likes" value={articles.reduce((sum, article) => sum + article.likes, 0)} icon={<Heart />} />
        <Stat title="Most liked" value={sorted[0]?.likes ?? 0} icon={<TrendingUp />} />
        <Stat title="Liked posts" value={articles.filter((article) => article.likes > 0).length} icon={<BarChart3 />} />
      </div>
      <div className="grid gap-3">
        {sorted.map((article) => (
          <div key={article.id}>
            <div className="mb-1 flex justify-between gap-3 text-sm font-bold"><span className="line-clamp-1">{article.title.ta}</span><span>{article.likes}</span></div>
            <div className="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-[#E50914]" style={{ width: `${(article.likes / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
