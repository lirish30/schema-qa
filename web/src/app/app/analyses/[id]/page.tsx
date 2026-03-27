"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertTriangle, XCircle, Info, Copy } from "lucide-react";

export default function AnalysisDetailPage({ params }: { params: { id: string } }) {
  const mockResult = {
    id: params.id,
    url: "https://demo-shop.com/products/running-shoe-123",
    status: "completed",
    page_type: "product_detail",
    confidence: "high",
    score: 85,
    rulepack: "v1.2.0",
    issues: [
      { id: "i1", code: "MISSING_RECOMMENDED", severity: "warning", message: "Missing recommended property 'brand'.", remediation: "Add a 'brand' property of type Brand or Organization.", layer: "google_rich_results" },
      { id: "i2", code: "CONFLICTING_DATA", severity: "error", message: "Multiple conflicting Price Specifications found.", remediation: "Ensure the price is only declared once in the Product graph to avoid search engine confusion.", layer: "conflict_detection" }
    ],
    suggested: "{\n" +
      '  "@context": "https://schema.org/",\n' +
      '  "@type": "Product",\n' +
      '  "name": "CloudStrider Pro",\n' +
      '  "image": "https://demo-shop.com/img/cloudstrider.jpg",\n' +
      '  "description": "Ultra-lightweight running shoe for daily miles.",\n' +
      '  "offers": {\n' +
      '    "@type": "Offer",\n' +
      '    "priceCurrency": "USD",\n' +
      '    "price": "149.99",\n' +
      '    "availability": "https://schema.org/InStock"\n' +
      '  }\n' +
      "}"
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight">Analysis #{mockResult.id}</h1>
            <Badge variant="secondary" className="capitalize">{mockResult.status}</Badge>
          </div>
          <p className="text-muted-foreground max-w-2xl truncate">{mockResult.url}</p>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline">Type: {mockResult.page_type}</Badge>
            <Badge variant="outline">Rulepack: {mockResult.rulepack}</Badge>
          </div>
        </div>
        <div className="flex items-center gap-6 bg-background border rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-sm font-medium text-muted-foreground mb-1">QA Score</div>
            <div className="text-3xl font-bold text-orange-500">{mockResult.score}</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-sm font-medium text-muted-foreground mb-1">Issues</div>
            <div className="text-3xl font-bold">{mockResult.issues.length}</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="issues">Issues ({mockResult.issues.length})</TabsTrigger>
          <TabsTrigger value="suggested">Suggested JSON-LD</TabsTrigger>
          <TabsTrigger value="guidance">Deploy Guidance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Validation Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Syntax & Vocabulary</span>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Google Rich Results</span>
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Conflict Detection</span>
                  <XCircle className="w-5 h-5 text-destructive" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="issues" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Issues Found</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockResult.issues.map(issue => (
                <div key={issue.id} className="border rounded-lg p-4 bg-slate-50">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={issue.severity === 'error' ? 'destructive' : 'secondary'} className="uppercase">
                        {issue.severity}
                      </Badge>
                      <span className="font-bold text-sm text-muted-foreground">{issue.code}</span>
                    </div>
                  </div>
                  <h3 className="font-medium mb-1">{issue.message}</h3>
                  <p className="text-sm text-muted-foreground bg-muted p-2 rounded mt-2 border">
                    <span className="font-medium text-foreground">Fix: </span>{issue.remediation}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggested" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Suggested JSON-LD</CardTitle>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Copy className="w-4 h-4" /> Copy Snippet
              </Button>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-950 text-slate-50 p-6 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed">
                <code>{mockResult.suggested}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guidance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Implementation Guidance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg flex items-center gap-2"><Info className="w-5 h-5 text-blue-500"/> Strip Existing Plugins</h3>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
