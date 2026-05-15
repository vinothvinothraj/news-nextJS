import type { Metadata } from "next";
import { articles } from "@/data/news";
import { ArticlePage } from "@/components/article-page";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return {
    title: article?.title.ta ?? "News",
    description: article?.description.ta,
    openGraph: {
      title: article?.title.ta,
      description: article?.description.ta,
      images: article ? [article.image] : []
    },
    twitter: {
      card: "summary_large_image",
      title: article?.title.ta,
      description: article?.description.ta,
      images: article ? [article.image] : []
    }
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePage slug={slug} />;
}
