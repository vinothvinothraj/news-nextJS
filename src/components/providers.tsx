"use client";

import { useEffect } from "react";
import { useNewsStore } from "@/store/news-store";

export function Providers({ children }: { children: React.ReactNode }) {
  const darkMode = useNewsStore((state) => state.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return children;
}
