"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AnalyzerPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    // Simulate an API call latency
    setTimeout(() => {
      setResult({
        url,
        score: 85,
        page_type: "product_detail",
        issues: [
          { severity: "warning", message: "Missing recommended field 'brand'." },
          { severity: "error", message: "Conflicting price representation found." }
        ],
        suggested: `{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Sample Product",
  ...
}`
      });
      setLoading(false);
    }, 1500);
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center mb-8">
        <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">Free Schema Analyzer</h1>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Test any public URL to see the extraction, validation, and suggested deployment guidance.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Inspect a URL</CardTitle>
            <CardDescription>Enter a live URL to get a comprehensive breakdown.</CardDescription>
          </CardHeader>
          <form onSubmit={handleAnalyze}>
            <CardContent className="flex gap-4">
              <Input 
                value={url} 
                onChange={(e) => setUrl(e.target.value)} 
                type="url" 
                placeholder="https://example.com/product" 
                required 
              />
              <Button type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze"}
              </Button>
            </CardContent>
          </form>
        </Card>

        {result && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">QA Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-orange-500">{result.score}/100</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Detected Page Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="text-lg">{result.page_type}</Badge>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Detected Issues ({result.issues.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.issues.map((i: any, index: number) => (
                  <div key={index} className="flex gap-3 items-center border p-3 rounded-md bg-slate-50">
                    <Badge variant={i.severity === "error" ? "destructive" : "outline"}>{i.severity}</Badge>
                    <span className="text-sm font-medium">{i.message}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Suggested JSON-LD</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{result.suggested}</code>
                </pre>
              </CardContent>
              <CardFooter className="bg-muted/50 justify-between items-center py-4">
                <span className="text-sm text-muted-foreground">Want to automate this?</span>
                <Button variant="outline" size="sm">View API Docs</Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
