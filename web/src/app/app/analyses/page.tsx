import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Search } from "lucide-react";

const mockAnalyses = [
  { id: "1", url: "https://demo-shop.com/products/running-shoe-123", type: "product_detail", score: 85, issues: 2, status: "completed", date: "2 hrs ago" },
  { id: "2", url: "https://demo-shop.com/blog/how-to-choose-running-shoes", type: "article", score: 98, issues: 0, status: "completed", date: "5 hrs ago" },
  { id: "3", url: "https://headless-demo.com/products/water-bottle-pro", type: "product_detail", score: 60, issues: 4, status: "completed", date: "1 day ago" },
  { id: "4", url: "https://demo-shop.com/about", type: "organization", score: 100, issues: 0, status: "completed", date: "2 days ago" },
  { id: "5", url: "https://headless-demo.com/categories/gear", type: "product_variant_group", score: 75, issues: 1, status: "failed", date: "3 days ago" },
];

export default function AnalysesListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analyses</h1>
          <p className="text-muted-foreground mt-1">History of all QA runs across your workspaces.</p>
        </div>
        <Link href="/app/analyses/new">
          <Button>New Analysis</Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search URLs..." className="pl-8" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>URL</TableHead>
                <TableHead>Page Type</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Issues</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAnalyses.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium max-w-[250px] truncate">{a.url}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{a.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={"font-bold " + (a.score < 80 ? "text-destructive" : "")}>{a.score}</span>
                  </TableCell>
                  <TableCell>{a.issues}</TableCell>
                  <TableCell>
                    <Badge variant={a.status === 'completed' ? 'secondary' : 'destructive'} className="capitalize">
                      {a.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.date}</TableCell>
                  <TableCell className="text-right">
                    <Link href={"/app/analyses/" + a.id} className="text-sm font-medium hover:underline">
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
