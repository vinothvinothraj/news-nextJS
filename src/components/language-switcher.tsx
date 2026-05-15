"use client";

import { Globe2, Moon, Sun } from "lucide-react";
import { languageNames } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import type { Locale } from "@/types/news";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const locale = useNewsStore((state) => state.locale);
  const setLocale = useNewsStore((state) => state.setLocale);
  const darkMode = useNewsStore((state) => state.darkMode);
  const toggleDarkMode = useNewsStore((state) => state.toggleDarkMode);

  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor="language">Language</label>
      <div className="relative">
        <Globe2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <select
          id="language"
          value={locale}
          onChange={(event) => setLocale(event.target.value as Locale)}
          className="h-10 rounded-lg border border-red-200/70 bg-[var(--soft)] pl-9 pr-3 text-sm font-semibold text-red-950 outline-none transition focus:border-[#E50914] dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50"
        >
          {(Object.keys(languageNames) as Locale[]).map((key) => (
            <option key={key} value={key}>{languageNames[key]}</option>
          ))}
        </select>
      </div>
      <Button aria-label="Toggle dark mode" variant="secondary" size="icon" onClick={toggleDarkMode}>
        {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </div>
  );
}
