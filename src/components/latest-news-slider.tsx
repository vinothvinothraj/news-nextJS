"use client";

import { useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { NewsCard } from "@/components/news-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export function LatestNewsSlider() {
  const locale = useNewsStore((state) => state.locale);
  const articles = useNewsStore((state) => state.articles);
  const sliderRef = useRef<HTMLDivElement>(null);
  const t = ui[locale];
  const latest = useMemo(() => articles.filter((article) => article.category === "sri-lanka").slice(0, 12), [articles]);

  const slide = (direction: "left" | "right") => {
    const node = sliderRef.current;
    if (!node) return;
    const amount = Math.min(node.clientWidth * 0.85, 820);
    node.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section>
      <SectionHeading
        title={t.latest}
        action={
          <div className="hidden gap-2 sm:flex">
            <Button variant="secondary" size="icon" onClick={() => slide("left")} aria-label="Previous latest news">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" onClick={() => slide("right")} aria-label="Next latest news">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        }
      />
      <div ref={sliderRef} className="scrollbar-hide flex max-w-full snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:gap-4">
        {latest.map((article) => (
          <div key={article.id} className="w-[84%] shrink-0 snap-start sm:w-[48%] lg:w-[32%] 2xl:w-[24%]">
            <NewsCard article={article} large={false} showShareIcons />
          </div>
        ))}
      </div>
    </section>
  );
}
