"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SearchModal } from "@/components/search-modal";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const locale = useNewsStore((state) => state.locale);
  const t = ui[locale];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const todayLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "ta" ? "ta-LK" : locale === "si" ? "si-LK" : "en-LK", {
        weekday: "short",
        year: "numeric",
        month: "long",
        day: "numeric"
      }).format(new Date()),
    [locale]
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-[var(--top-strip-height)] border-b border-white/10 bg-zinc-950 text-white">
        <div className="container-page flex h-full items-center justify-between gap-3 text-[11px] font-semibold sm:text-xs">
          <div className="min-w-0 truncate">{todayLabel}</div>
          <div className="flex items-center gap-1.5">
            <SocialLink href="https://facebook.com" label="Facebook"><FaFacebookF className="h-3.5 w-3.5" /></SocialLink>
            <SocialLink href="https://x.com" label="X"><FaXTwitter className="h-3.5 w-3.5" /></SocialLink>
            <SocialLink href="https://instagram.com" label="Instagram"><FaInstagram className="h-3.5 w-3.5" /></SocialLink>
            <SocialLink href="https://youtube.com" label="YouTube"><FaYoutube className="h-3.5 w-3.5" /></SocialLink>
            <SocialLink href="https://whatsapp.com/channel/" label="WhatsApp"><FaWhatsapp className="h-3.5 w-3.5" /></SocialLink>
          </div>
        </div>
      </div>
      <header className="fixed inset-x-0 top-[var(--top-strip-height)] z-40 border-b border-[var(--border)] bg-[var(--background)]/96 backdrop-blur-xl">
        <div className="container-page flex min-h-[var(--navbar-height)] items-center justify-between gap-2 py-2 sm:gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Ilankai Tamil News home">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#E50914] text-base font-black text-white sm:h-10 sm:w-10 sm:text-lg">IT</span>
            <span className="min-w-0 leading-tight">
              <span className="block text-base font-black sm:text-xl">இலங்கை தமிழ் News</span>
              <span className="hidden text-xs font-semibold text-zinc-500 sm:block">Sri Lanka Tamil news first</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {categories.slice(0, 7).map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-black/5 dark:hover:bg-white/10",
                  isActive(`/category/${category.slug}`) && "bg-[#E50914] text-white shadow-lg shadow-red-900/15 hover:bg-[#E50914] dark:hover:bg-[#E50914]"
                )}
                aria-current={isActive(`/category/${category.slug}`) ? "page" : undefined}
              >
                {category.label[locale]}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Button variant="secondary" size="icon" aria-label={t.search} onClick={() => setSearchOpen(true)}>
              <Search className="h-4 w-4" />
            </Button>
            <div className="hidden sm:block"><LanguageSwitcher /></div>
            <Link
              href="/admin"
              className={cn(
                "hidden rounded-lg border border-red-200/80 bg-red-50/90 p-2 text-red-900 hover:bg-red-100 dark:border-white/10 dark:bg-zinc-900/70 dark:text-[var(--foreground)] dark:hover:bg-zinc-800 lg:inline-flex",
                isActive("/admin") && "border-[#E50914] bg-[#E50914] text-white hover:bg-[#E50914]"
              )}
              aria-label={t.admin}
              aria-current={isActive("/admin") ? "page" : undefined}
            >
              <LayoutDashboard className="h-5 w-5" />
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <div className="container-page pb-4 lg:hidden">
            <div className="glass grid max-h-[calc(100vh-5rem)] gap-2 overflow-y-auto rounded-lg p-3">
              <LanguageSwitcher />
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className={cn(
                    "rounded-lg px-3 py-2 font-semibold hover:bg-black/5 dark:hover:bg-white/10",
                    isActive(`/category/${category.slug}`) && "bg-[#E50914] text-white"
                  )}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(`/category/${category.slug}`) ? "page" : undefined}
                >
                  {category.label[locale]}
                </Link>
              ))}
              <Link
                href="/admin"
                className={cn("rounded-lg px-3 py-2 font-semibold hover:bg-black/5 dark:hover:bg-white/10", isActive("/admin") && "bg-[#E50914] text-white")}
                onClick={() => setMenuOpen(false)}
              >
                {t.admin}
              </Link>
            </div>
          </div>
        )}
      </header>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-[#E50914]"
    >
      {children}
    </a>
  );
}
