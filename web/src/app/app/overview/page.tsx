import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <Link href="/app/analyses/new">
          <Button>New Analysis</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Analyses (30d)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Monitors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">3 sites tracking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">2</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg QA Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92/100</div>
            <p className="text-xs text-muted-foreground">+2 pts from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Analyses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              {[
                { url: "/products/running-shoe", type: "product_detail", score: 98, status: "completed" },
                { url: "/blog/health-tips", type: "article", score: 85, status: "completed" },
                { url: "/products/yoga-mat", type: "product_detail", score: 100, status: "completed" },
                { url: "/about-us", type: "organization", score: 72, status: "completed" },
              ].map((job, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                  <div className="flex flex-col gap-1">
                    <span className="font-medium truncate max-w-[200px] sm:max-w-xs">{job.url}</span>
                    <span className="text-muted-foreground text-xs">{job.type}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={job.score < 80 ? "destructive" : "secondary"}>{job.score}</Badge>
                    <Link href={`/app/analyses/job-${i}`} className="text-muted-foreground hover:text-foreground">View</Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-md border p-3 border-destructive bg-destructive/5">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="destructive">High</Badge>
                  <span className="text-xs text-muted-foreground">2 hrs ago</span>
                </div>
                <div className="text-sm font-medium mb-1">Missing 'price' on /products/t-shirt</div>
                <div className="text-xs text-muted-foreground">Monitor: Main Store Core Collection</div>
              </div>
              <div className="rounded-md border p-3 bg-slate-50">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="secondary">Warning</Badge>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </div>
                <div className="text-sm font-medium mb-1">Deprecated Review property used</div>
                <div className="text-xs text-muted-foreground">Monitor: Global Blog Template</div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">View All Alerts</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
