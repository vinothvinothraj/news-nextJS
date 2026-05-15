import { Footer } from "@/components/footer";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { Navbar } from "@/components/navbar";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-[calc(var(--top-strip-height)+var(--navbar-height)+12px)] sm:pt-[calc(var(--top-strip-height)+var(--navbar-height)+16px)]">{children}</main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
