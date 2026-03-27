import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#EDEDED]">
      <div className="w-full bg-[#111] border-b border-white/10 py-2 flex justify-center items-center text-xs sm:text-sm font-medium z-50 relative">
        <span className="text-zinc-400">Catch structured-data regressions before they hit production.</span>
        <Link href="/analyzer" className="ml-3 text-white flex items-center hover:opacity-80 transition-opacity">
          Try the Free Analyzer <ArrowRight className="ml-1 w-3 h-3" />
        </Link>
      </div>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
