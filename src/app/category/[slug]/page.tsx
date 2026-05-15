import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { CategoryPage } from "@/components/category-page";
import type { CategorySlug } from "@/types/news";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  return {
    title: category?.label.ta ?? "Category",
    description: category?.description.ta
  };
}

export default async function Page({ params }: { params: Promise<{ slug: CategorySlug }> }) {
  const { slug } = await params;
  return <CategoryPage slug={slug} />;
}
