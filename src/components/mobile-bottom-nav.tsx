"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, Search, Trophy, Tv } from "lucide-react";
import { useState } from "react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { cn } from "@/lib/utils";
import { SearchModal } from "@/components/search-modal";

export function MobileBottomNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const locale = useNewsStore((state) => state.locale);
  const t = ui[locale];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--background)]/95 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden" aria-label="Mobile bottom navigation">
        <div className="grid grid-cols-5 gap-1 text-[10px] font-bold leading-tight">
          <Link className={cn("grid min-w-0 place-items-center gap-0.5 rounded-lg px-1 py-1.5", pathname === "/" && "bg-[#E50914] text-white")} href="/"><Home className="h-5 w-5" /><span className="max-w-full truncate">{t.home}</span></Link>
          <Link className={cn("grid min-w-0 place-items-center gap-0.5 rounded-lg px-1 py-1.5", isActive("/category/sri-lanka") && "bg-[#E50914] text-white")} href="/category/sri-lanka"><Tv className="h-5 w-5" /><span className="max-w-full truncate">LK</span></Link>
          <button className="grid min-w-0 place-items-center gap-0.5 rounded-lg px-1 py-1.5" onClick={() => setOpen(true)}><Search className="h-5 w-5" /><span className="max-w-full truncate">{t.search}</span></button>
          <Link className={cn("grid min-w-0 place-items-center gap-0.5 rounded-lg px-1 py-1.5", isActive("/category/sports") && "bg-[#E50914] text-white")} href="/category/sports"><Trophy className="h-5 w-5" /><span className="max-w-full truncate">{t.categories}</span></Link>
          <Link className={cn("grid min-w-0 place-items-center gap-0.5 rounded-lg px-1 py-1.5", isActive("/admin") && "bg-[#E50914] text-white")} href="/admin"><LayoutDashboard className="h-5 w-5" /><span className="max-w-full truncate">{t.admin}</span></Link>
        </div>
      </nav>
      <SearchModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
