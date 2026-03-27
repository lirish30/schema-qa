import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AlertsListPage() {
  const mockAlerts = [
    { id: "a1", severity: "error", monitor: "Main Store Product Loop", target: "https://demo-shop.com/products/running-shoe-123", drift: "Missing Property 'price'", status: "open", date: "2 hrs ago" },
    { id: "a2", severity: "warning", monitor: "Global Blog Template", target: "https://demo-shop.com/blog/how-to-choose", drift: "Deprecated Property 'Review'", status: "acknowledged", date: "1 day ago" },
    { id: "a3", severity: "error", monitor: "Category Pages", target: "https://headless-demo.com/categories/gear", drift: "JSON-LD Array Conflict", status: "resolved", date: "3 days ago" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Alerts</h1>
          <p className="text-muted-foreground mt-1">Review semantic drift and QA issues caught by your monitors.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Open Alerts</CardTitle>
          <CardDescription>All unresolved alerts across workspaces.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead>Drift / Issue</TableHead>
                <TableHead>Target URL</TableHead>
                <TableHead>Monitor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAlerts.map((a) => (
                <TableRow key={a.id} className={a.status === 'open' ? "bg-slate-50" : ""}>
                  <TableCell>
                    <Badge variant={a.severity === 'error' ? 'destructive' : 'secondary'} className="uppercase">
                      {a.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-sm">{a.drift}</TableCell>
                  <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">{a.target}</TableCell>
                  <TableCell className="text-sm">{a.monitor}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">{a.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{a.date}</TableCell>
                  <TableCell className="text-right">
                    {a.status === 'open' && (
                      <Button variant="ghost" size="sm">Acknowledge</Button>
                    )}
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
