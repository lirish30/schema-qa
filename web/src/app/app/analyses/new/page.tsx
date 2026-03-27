"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function NewAnalysisPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Mock simulation
    setTimeout(() => {
      setLoading(false);
      router.push("/app/analyses/1");
    }, 1000);
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Run Analysis</h1>
        <p className="text-muted-foreground mt-1">Submit a URL or raw HTML to validate structured data.</p>
      </div>

      <Tabs defaultValue="url" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="url">URL Fetch</TabsTrigger>
          <TabsTrigger value="html">Raw HTML</TabsTrigger>
        </TabsList>
        <TabsContent value="url">
          <Card>
            <form onSubmit={onSubmit}>
              <CardHeader>
                <CardTitle>Fetch URL</CardTitle>
                <CardDescription>
                  We will fetch the URL exactly as Googlebot would, bypassing simple JS if headless rendering is disabled.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="url">Target URL</Label>
                  <Input id="url" type="url" placeholder="https://example.com/product/123" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="typeHint">Page Type Hint (Optional)</Label>
                  <Input id="typeHint" type="text" placeholder="e.g. product_detail" />
                  <p className="text-xs text-muted-foreground">If omitted, our heuristic classifier will attempt to guess it.</p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Running..." : "Run Analysis"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="html">
          <Card>
            <CardHeader>
              <CardTitle>Paste HTML</CardTitle>
              <CardDescription>Paste raw CMS output to validate before deploying.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="html">Raw HTML</Label>
                <textarea 
                  id="html" 
                  className="w-full min-h-[200px] p-3 rounded-md border text-sm font-mono"
                  placeholder="<!DOCTYPE html><html>..." 
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
              <Button type="button">Run Analysis</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
