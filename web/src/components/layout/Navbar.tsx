import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getSessionData } from '@/lib/auth';

export function Navbar() {
  const session = getSessionData();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[#0A0A0A]/60">
      <div className="container mx-auto px-4 flex h-14 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-8">
          <Link href="/" className="flex items-center space-x-2 text-white">
            <div className="w-4 h-4 rounded-sm border-2 border-white opacity-80" />
            <span className="font-semibold text-sm tracking-tight text-white/90">Schema QA</span>
          </Link>
          <nav className="hidden gap-6 md:flex">
            <Link href="/product" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Product</Link>
            <Link href="/solutions" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Solutions</Link>
            <Link href="/pricing" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Pricing</Link>
            <Link href="/docs" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Docs</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {session ? (
            <Link href="/app/overview">
              <Button variant="outline" className="h-8 px-4 border-white/20 bg-transparent text-white hover:bg-white/5 hover:text-white transition-all text-xs font-semibold rounded-md">Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors hidden sm:block">
                Log in
              </Link>
              <Link href="/signup">
                <Button className="h-8 px-4 bg-white text-black hover:bg-zinc-200 shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all font-semibold text-xs rounded-md">Try Free</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
