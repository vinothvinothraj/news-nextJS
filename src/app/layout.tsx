import type { Metadata } from "next";
import { Noto_Sans_Tamil } from "next/font/google";
import "@/app/globals.css";
import "@/app/layout.css";
import { Providers } from "@/components/providers";

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-noto",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Ilankai Tamil News | இலங்கை தமிழ் செய்திகள்",
    template: "%s | Ilankai Tamil News"
  },
  description: "Sri Lanka Tamil news portal with breaking local, world, cinema, sports, business, education, health and technology news.",
  openGraph: {
    title: "Ilankai Tamil News",
    description: "Modern Sri Lanka Tamil news portal.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ilankai Tamil News",
    description: "Sri Lanka Tamil news first."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ta" suppressHydrationWarning>
      <body className={notoTamil.variable}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
