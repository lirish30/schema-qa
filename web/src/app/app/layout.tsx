import Link from "next/link";
import { getSessionData } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { logoutAction } from "@/app/actions/auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = getSessionData();

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <aside className="w-64 border-r bg-background flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="h-14 border-b flex items-center px-4 font-bold">
          Schema QA
        </div>
        <div className="p-4 border-b text-sm">
          <div className="font-medium">{session?.workspaceName}</div>
          <div className="text-muted-foreground text-xs">{session?.role}</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/app/overview" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">
            Overview
          </Link>
          <Link href="/app/analyses" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">
            Analyses
          </Link>
          <Link href="/app/monitors" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">
            Monitors
          </Link>
          <Link href="/app/alerts" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">
            Alerts
          </Link>
          <Link href="/app/sites" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">
            Sites
          </Link>
          <div className="py-2">
            <div className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Settings</div>
            <Link href="/app/api-keys" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">API Keys</Link>
            <Link href="/app/webhooks" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">Webhooks</Link>
            <Link href="/app/usage" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted text-muted-foreground hover:text-foreground">Usage & Billing</Link>
          </div>
        </nav>
        <div className="p-4 border-t">
          <form action={logoutAction}>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground" type="submit">
              Log out
            </Button>
          </form>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b bg-background flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10">
          <div className="md:hidden font-bold">Schema QA</div>
          <div className="flex-1" />
          <div className="text-sm font-medium">{session?.email}</div>
        </header>
        <div className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
