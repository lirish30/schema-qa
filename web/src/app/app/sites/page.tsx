import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Globe, Plus } from "lucide-react";

export default function SitesPage() {
  const mockSites = [
    { id: "s1", domain: "demo-shop.com", platform: "Shopify", monitors: 12, avgScore: 88, status: "healthy" },
    { id: "s2", domain: "headless-demo.com", platform: "Next.js", monitors: 2, avgScore: 71, status: "needs_attention" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sites</h1>
          <p className="text-muted-foreground mt-1">Organize your monitors and analyses by domain.</p>
        </div>
        <Button className="gap-2"><Plus className="w-4 h-4"/> Add Site</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockSites.map((site) => (
          <Card key={site.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">{site.domain}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4 pt-4">
              <div className="text-sm font-medium text-muted-foreground">Platform: <span className="text-foreground">{site.platform}</span></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-muted-foreground">Monitors</span>
                  <div className="font-bold text-xl">{site.monitors}</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-muted-foreground">Avg Score</span>
                  <div className={"font-bold text-xl " + (site.avgScore < 80 ? 'text-orange-500' : 'text-green-500')}>
                    {site.avgScore}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-4 border-t">
              <Button variant="outline" className="w-full">View Site Dashboard</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
