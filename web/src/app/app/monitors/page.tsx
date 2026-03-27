import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PlayCircle, PauseCircle } from "lucide-react";

export default function MonitorsListPage() {
  const mockMonitors = [
    { id: "m1", url: "https://demo-shop.com/products/running-shoe-123", type: "product_detail", schedule: "daily", status: "active", lastRun: "2 hrs ago", lastAlert: "None" },
    { id: "m2", url: "https://demo-shop.com/blog/how-to-choose-running-shoes", type: "article", schedule: "weekly", status: "active", lastRun: "1 day ago", lastAlert: "2 days ago" },
    { id: "m3", url: "https://headless-demo.com/categories/gear", type: "product_variant_group", schedule: "daily", status: "paused", lastRun: "1 week ago", lastAlert: "Never" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitors</h1>
          <p className="text-muted-foreground mt-1">Schedule crawler runs to detect semantic drift post-deploy.</p>
        </div>
        <Link href="/app/monitors/new">
          <Button>Create Monitor</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Monitors</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Target URL</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Run</TableHead>
                <TableHead>Last Alert</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMonitors.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium max-w-[250px] truncate">{m.url}</TableCell>
                  <TableCell className="capitalize">{m.schedule}</TableCell>
                  <TableCell>
                    <Badge variant={m.status === 'active' ? 'secondary' : 'outline'} className="capitalize">
                      {m.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{m.lastRun}</TableCell>
                  <TableCell className="text-muted-foreground">{m.lastAlert}</TableCell>
                  <TableCell className="text-right flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      {m.status === 'active' ? <PauseCircle className="w-4 h-4 text-muted-foreground" /> : <PlayCircle className="w-4 h-4 text-muted-foreground" />}
                    </Button>
                    <Link href={"/app/monitors/" + m.id} className="text-sm font-medium hover:underline">
                      View
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
