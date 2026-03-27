import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export default function WebhooksPage() {
  const mockWebhooks = [
    { id: "w1", url: "https://hook.zapier.com/hooks/catch/123/abc", events: ["monitor.alert_created"], active: true, lastSent: "1 day ago" },
    { id: "w2", url: "https://api.mycompany.com/webhooks/schema-qa", events: ["analysis.completed", "analysis.failed"], active: false, lastSent: "Never" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Webhooks</h1>
          <p className="text-muted-foreground mt-1">Receive realtime HTTP pushes when events occur in your workspace.</p>
        </div>
        <Button>Add Endpoint</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Configured Endpoints</CardTitle>
          <CardDescription>We will sign webhook bodies with your workspace secret.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Endpoint URL</TableHead>
                <TableHead>Subscribed Events</TableHead>
                <TableHead>Active</TableHead>
                <TableHead>Last Sent</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockWebhooks.map((w) => (
                <TableRow key={w.id}>
                  <TableCell className="font-medium max-w-[250px] truncate">{w.url}</TableCell>
                  <TableCell>
                    {w.events.map(ev => (
                      <Badge key={ev} variant="secondary" className="mr-1 mb-1 text-xs font-mono">{ev}</Badge>
                    ))}
                  </TableCell>
                  <TableCell>
                    <Switch checked={w.active} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{w.lastSent}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                    <Button variant="ghost" size="sm" className="text-destructive">Delete</Button>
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
