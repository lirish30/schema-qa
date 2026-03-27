import Link from 'next/link';

export default function DocsPage() {
  return (
    <div className="container py-12 md:py-24 max-w-4xl flex gap-12">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 shrink-0">
        <nav className="sticky top-24 space-y-8">
          <div>
            <h4 className="font-semibold mb-2">Getting Started</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/docs/quickstart">Quickstart</Link></li>
              <li><Link href="/docs/authentication">Authentication</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">API Reference</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/docs/api/analyses">Analyses</Link></li>
              <li><Link href="/docs/api/monitors">Monitors</Link></li>
              <li><Link href="/docs/api/alerts">Alerts</Link></li>
            </ul>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Documentation</h1>
            <p className="text-xl text-muted-foreground mt-2">
              Learn how to integrate the Schema QA API into your CI/CD pipelines, headless commerce platforms, and internal tools.
            </p>
          </div>
          
          <div className="prose dark:prose-invert">
            <h3>Quickstart</h3>
            <p>
              The Schema QA API analyzes web pages deterministically to ensure your JSON-LD matches both Schema.org vocabularies and Google's Rich Results tests.
            </p>
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm mt-4">
              <code>{`curl -X POST "https://api.schemaqa.com/v1/analyses/" \\
  -H "X-API-Key: YOUR_API_KEY" \\
  -d '{"url": "https://example.com", "page_type_hint": "product_detail"}'`}</code>
            </pre>
            
            <h3 className="mt-8">Why use the API?</h3>
            <p>
              Instead of manually pasting code snippets into the Rich Results Test tool or relying on SEO crawler batches, Schema QA validates structured data programmatically.
            </p>
            <ul>
              <li><strong>CI/CD Integration:</strong> Validate your staging URLs before shipping.</li>
              <li><strong>Monitoring:</strong> Set up cron-style schedules to detect semantic configuration drift.</li>
              <li><strong>Extract over Hallucinate:</strong> We use deterministic `extruct` scraping—not LLM hallucinations—to guarantee your QA is 100% accurate.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
