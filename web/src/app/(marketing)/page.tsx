import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Code2, Database, ShieldCheck, Activity, MonitorCheck, Webhook, Box, Lock, LayoutTemplate, FileCheck, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-[#0A0A0A] text-[#EDEDED] font-sans selection:bg-white/20">
      
      {/* 3. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none" />
        <div className="z-10 max-w-4xl flex flex-col items-center gap-6">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.1]">
            Prevent schema regressions before deploy. <br className="hidden md:block" />
            <span className="text-zinc-500">Detect drift after.</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed font-medium">
            The API-first structured data QA platform for mid-market ecommerce and engineering teams. Validate markup, detect conflicts, and monitor semantics with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link href="/analyzer">
              <Button size="lg" className="h-12 px-8 bg-white text-black hover:bg-zinc-200 font-semibold rounded-md transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]">
                Try the Free Analyzer
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent border-white/20 text-white hover:bg-white/5 hover:text-white rounded-md font-semibold transition-all">
                Read the Docs
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mt-8 text-xs sm:text-sm text-zinc-500 font-medium tracking-wide items-center">
            <span>Works with Shopify, Next.js, WordPress, and Headless</span>
            <span className="hidden sm:inline">•</span>
            <span>API-first</span>
            <span className="hidden sm:inline">•</span>
            <span>CI-ready</span>
          </div>
        </div>
      </section>

      {/* 4. Hero Product Visual Mockup */}
      <section className="w-full max-w-6xl mx-auto px-4 pb-24 relative z-10">
        <div className="rounded-xl border border-white/10 bg-[#111111] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden aspect-[16/9] flex relative group">
          {/* Sidebar */}
          <div className="w-1/4 border-r border-white/5 bg-[#0a0a0a] p-4 hidden md:flex flex-col gap-2">
            <div className="text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Dashboard</div>
            <div className="px-3 py-2 rounded bg-white/5 text-sm text-white flex items-center gap-2"><Activity className="w-4 h-4"/> Monitors</div>
            <div className="px-3 py-2 rounded text-sm text-zinc-400 flex items-center gap-2"><LayoutTemplate className="w-4 h-4"/> Rulepacks</div>
            <div className="px-3 py-2 rounded text-sm text-zinc-400 flex items-center gap-2"><Webhook className="w-4 h-4"/> Webhooks</div>
          </div>
          {/* Main Panel */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div className="font-medium text-lg text-white">Analysis Run #4092</div>
              <div className="px-3 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded-full border border-red-500/20">FAILED</div>
            </div>
            {/* Split pane */}
            <div className="flex-1 flex gap-6">
              <div className="flex-1 rounded border border-white/5 bg-[#0e0e0e] p-4 font-mono text-xs text-zinc-400">
                <div className="text-zinc-600 mb-2">{`// Extracted JSON-LD`}</div>
                <div>{`{`}</div>
                <div className="pl-4">{`"@context": "https://schema.org",`}</div>
                <div className="pl-4">{`"@type": "Product",`}</div>
                <div className="pl-4 text-white">{`"name": "Alpha Series Chair",`}</div>
                <div className="pl-4 flex items-center">
                  <span className="bg-red-500/20 text-red-300 px-1 py-0.5 rounded -ml-1">{`"offers": [ ...conflict detected... ]`}</span>
                </div>
                <div>{`}`}</div>
              </div>
              <div className="w-1/3 flex flex-col gap-4">
                <div className="rounded border border-red-500/20 bg-red-500/5 p-4">
                  <div className="text-red-400 font-semibold text-sm mb-1">Conflict Detection</div>
                  <div className="text-zinc-400 text-xs leading-relaxed">Duplicate offers payloads injected by 3rd-party review app. Remove conflicting graph.</div>
                </div>
                <div className="rounded border border-white/5 bg-[#0e0e0e] p-4">
                  <div className="text-white font-semibold text-sm mb-1">Monitor Status</div>
                  <div className="text-zinc-400 text-xs">Alert deployed via Slack Webhook to #engineering.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Social Proof / Ecosystem Strip */}
      <section className="border-y border-white/5 bg-black py-8 overflow-hidden">
        <div className="container mx-auto flex flex-wrap justify-center sm:justify-between items-center gap-8 px-4 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><Box className="w-5 h-5"/> Shopify</span>
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><span className="border border-white/50 rounded-full w-5 h-5 inline-flex items-center justify-center font-serif text-sm">N</span> Next.js</span>
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><Lock className="w-5 h-5"/> WordPress</span>
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><Database className="w-5 h-5"/> Headless Commerce</span>
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><Webhook className="w-5 h-5"/> Webhooks</span>
          <span className="text-lg font-bold tracking-tight text-white flex items-center gap-2"><Code2 className="w-5 h-5"/> OpenAPI</span>
        </div>
      </section>

      {/* 6. Why Schema QA Section */}
      <section className="py-24 px-4 container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">Built for release confidence, <br className="hidden sm:block"/>not one-time snippets.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Google-Aware Validation", desc: "Validate against actual Google-supported markup rules and eligibility requirements, going far beyond generic schema syntax checks.", icon: ShieldCheck },
            { title: "Deep Conflict Detection", desc: "Automatically surface duplicate payloads, conflicting JSON-LD configurations, and rogue markup injected by themes, plugins, and apps.", icon: MonitorCheck },
            { title: "Evidence-Backed Fixes", desc: "Stop guessing what broke. See exactly what properties are missing, why they matter, and precise code provenance for where the issue was found.", icon: FileCheck },
            { title: "Post-Deploy Drift Monitoring", desc: "HTML changes constantly. Monitor semantic drift over time to detect meaningful markup regressions before they impact organic visibility.", icon: Activity }
          ].map((item, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-[#111] p-6 hover:bg-[#151515] transition-colors group">
              <item.icon className="w-8 h-8 text-white/50 mb-4 group-hover:text-white transition-colors" />
              <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Core Workflow Section */}
      <section className="py-24 border-t border-white/5 bg-black px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-16 text-center">How high-velocity teams use Schema QA</h2>
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {[
              { step: "01", title: "Analyze", desc: "Submit any URL, raw HTML, or CMS webhook payload to trigger an instant extraction of all visible content and embedded schema." },
              { step: "02", title: "Validate", desc: "Our engine categorizes outputs into syntax errors, unsupported properties, content mismatches, and structural conflicts." },
              { step: "03", title: "Fix", desc: "Receive a deterministically corrected JSON-LD graph output alongside framework-specific deployment guidance to resolve the issue quickly." },
              { step: "04", title: "Monitor", desc: "Lock it in. Configure scheduled monitors and webhooks to track semantic drift across your most important templates after every release." }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10">
                <div className="w-14 h-14 rounded-full bg-black border border-white/20 flex items-center justify-center text-white font-mono text-sm mb-6 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  {s.step}
                </div>
                <h3 className="text-xl font-medium text-white mb-3">{s.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Feature Grid Expand */}
      <section className="py-24 bg-[#0A0A0A] px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            <div className="md:col-span-2 rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-end relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111]/90 z-10" />
              <div className="absolute top-8 right-8 z-0 opacity-20"><Box className="w-32 h-32" /></div>
              <div className="relative z-20">
                <h3 className="text-xl font-semibold text-white mb-2">Page-Type Detection</h3>
                <p className="text-zinc-400 text-sm">Automatically detect Product, Article, FAQ, and Collection pages without manual configuration.</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-end">
              <h3 className="text-xl font-semibold text-white mb-2">Existing Inventory</h3>
              <p className="text-zinc-400 text-sm">Map out every structured data graph present on the page layout.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-end">
              <h3 className="text-xl font-semibold text-white mb-2">Content Mismatch</h3>
              <p className="text-zinc-400 text-sm">Compare JSON-LD against rendered HTML to ensure semantic accuracy.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-end">
              <h3 className="text-xl font-semibold text-white mb-2">CI/CD Validation</h3>
              <p className="text-zinc-400 text-sm">Catch regressions in staging. Fail builds programmatically.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-end">
              <h3 className="text-xl font-semibold text-white mb-2">Alerts & Hooks</h3>
              <p className="text-zinc-400 text-sm">Route anomalies directly to Slack, email, or incident tools.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Buyer-Specific Value Section */}
      <section className="py-24 border-y border-white/5 bg-[#0e0e0e] px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
            <div>
              <div className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-6 border-b border-white/10 pb-4">For SEO Teams</div>
              <ul className="space-y-6">
                {[
                  "Catch eligibility issues before rollout.",
                  "Eliminate hours of manual, page-by-page spreadsheet audits.",
                  "See exactly what markup changed after a platform migration or theme update.",
                  "Gain crystal-clear diagnostics on rich result eligibility."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-white/30 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-6 border-b border-white/10 pb-4">For Engineering Teams</div>
              <ul className="space-y-6">
                {[
                  "Validate structural invariants directly in your CI/CD pipelines.",
                  "Integrate seamlessly using our REST API and SDKs.",
                  "Get deterministic, actionable error outputs wrapped in evidence.",
                  "Prevent third-party storefront plugins from silently breaking production schemas."
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-white/30 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Integrations / Developer Section */}
      <section className="py-32 bg-black px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.03),transparent_40%)] pointer-events-none" />
        <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">Made for modern storefront stacks.</h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Connect Schema QA to your existing ecosystem. We support headless architectures, monolithic CMS platforms, and everything in between.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['API-First', 'Webhooks', 'OpenAPI', 'Shopify', 'Next.js', 'WordPress', 'Headless'].map(t => (
                <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300 font-medium">{t}</span>
              ))}
            </div>
            <Link href="/docs/api">
              <Button variant="outline" className="h-11 px-6 bg-transparent border-white/20 text-white hover:bg-white/5 hover:text-white rounded-md font-semibold transition-all group">
                Read the API Docs <ChevronRight className="ml-2 w-4 h-4 opacity-50 group-hover:opacity-100 transition-all" />
              </Button>
            </Link>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0A0A0A] p-6 shadow-2xl font-mono text-sm">
            <div className="flex gap-2 mb-4 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="text-zinc-500 mb-1">{"$ curl -X POST https://api.schemaqa.com/v1/analyze \\"}</div>
            <div className="text-zinc-500 mb-1 ml-4">{'-H "Authorization: Bearer sqa_***" \\'}</div>
            <div className="text-zinc-500 mb-4 ml-4">{`-d '{"url": "https://store.com/p/1"}'`}</div>
            <div className="text-emerald-400 mb-1">{`{`}</div>
            <div className="text-emerald-400 ml-4">{`"status": "completed",`}</div>
            <div className="text-emerald-400 ml-4">{`"issues": [`}</div>
            <div className="text-emerald-400 ml-8">{`{ "type": "conflict", "severity": "high" }`}</div>
            <div className="text-emerald-400 ml-4">{`]`}</div>
            <div className="text-emerald-400">{`}`}</div>
          </div>
        </div>
      </section>

      {/* 12. Free Analyzer CTA Section */}
      <section className="py-24 border-y border-white/5 bg-[#111] px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">Run your first schema QA check in minutes.</h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
            Drop in a URL to detect page types, surface missing fields, flag plugin conflicts, and preview the fixes. No setup required.
          </p>
          <div className="flex flex-col sm:flex-row max-w-xl mx-auto items-center gap-2 mb-8">
            <input type="url" placeholder="https://your-store.com/products/example" className="flex-1 w-full h-12 bg-[#0A0A0A] border border-white/20 rounded-md px-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors" />
            <Button className="h-12 w-full sm:w-auto px-8 bg-white text-black hover:bg-zinc-200 font-semibold rounded-md transition-all">
              Analyze Page
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm text-zinc-500">
            <Link href="/demo" className="hover:text-white transition-colors">Book a Demo</Link>
            <span className="hidden sm:inline">•</span>
            <Link href="/docs" className="hover:text-white transition-colors">View Developer Docs</Link>
          </div>
        </div>
      </section>

      {/* 14. Pricing Teaser Section */}
      <section className="py-24 bg-[#0A0A0A] px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white mb-16 text-center">Simple, transparent pricing.</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Free</h3>
                <p className="text-sm text-zinc-400 mb-8 border-b border-white/10 pb-8">Limited analyzer credits. Perfect for trying out the engine.</p>
              </div>
              <Button variant="outline" className="w-full border-white/20 text-white bg-transparent hover:bg-white/5 hover:text-white rounded-md font-semibold transition-all">Start for free</Button>
            </div>
            <div className="rounded-xl border border-white/30 bg-[#151515] p-8 flex flex-col justify-between relative shadow-[0_0_30px_rgba(255,255,255,0.05)]">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-white opacity-50" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Starter</h3>
                <p className="text-sm text-zinc-400 mb-8 border-b border-white/10 pb-8">API access and scheduled monitors. For growing storefronts.</p>
              </div>
              <Button className="w-full bg-white text-black hover:bg-zinc-200">Start free trial</Button>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Growth</h3>
                <p className="text-sm text-zinc-400 mb-8 border-b border-white/10 pb-8">Full CI/CD use, unlimited webhooks, and high-volume quotas.</p>
              </div>
              <Button variant="outline" className="w-full border-white/20 text-white bg-transparent hover:bg-white/5 hover:text-white rounded-md font-semibold transition-all">Contact Sales</Button>
            </div>
          </div>
          <p className="text-center text-zinc-500 text-sm mt-8">Custom SLAs, SAML SSO, and agency-level multi-tenancy available upon request.</p>
        </div>
      </section>

      {/* 15. Minimalist FAQ */}
      <section className="py-24 border-t border-white/5 bg-[#0e0e0e] px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-12 text-center">Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              { q: "Does valid markup guarantee rich results?", a: "No tool can guarantee Google will display a rich result, as that depends on domain authority and algorithmic discretion. Schema QA ensures your code is 100% technically eligible and compliant so you aren't disqualified by syntax or missing properties." },
              { q: "How is this different from a schema generator?", a: "Generators build static snippets. Schema QA is an operational layer that analyzes existing markup, detects conflicts from third-party apps, guides corrections, and monitors for regressions over time." },
              { q: "Can I use this in CI/CD?", a: "Yes. Our API allows you to send payloads during your build process and fail the build if critical schema properties are missing from your templates." },
              { q: "Do you monitor changes after deployment?", a: "Yes. You can configure scheduled monitors to ping key URLs daily or weekly, alerting you via webhook if the semantic structure of your JSON-LD drifts unexpectedly." }
            ].map((faq, i) => (
              <details key={i} className="group border-b border-white/10 pb-4">
                <summary className="text-white font-medium cursor-pointer flex justify-between items-center py-2 list-none">
                  {faq.q}
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="text-zinc-400 text-sm mt-4 pr-8 pb-2 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 16. Final CTA Section */}
      <section className="py-32 bg-[#111] px-4 relative flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_60%)] pointer-events-none" />
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 relative z-10">Ship structured data<br/>with confidence.</h2>
        <p className="text-lg text-zinc-400 max-w-2xl mb-10 relative z-10">
          Stop guessing if your schema is right. Catch regressions before they cost you organic visibility.
        </p>
        <div className="flex gap-4 relative z-10">
          <Link href="/analyzer">
            <Button size="lg" className="h-12 px-8 bg-white text-black hover:bg-zinc-200 font-semibold rounded-md shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all">
              Try the Free Analyzer
            </Button>
          </Link>
          <Link href="/docs">
            <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent border-white/20 text-white hover:bg-white/5 font-semibold rounded-md">
              Read the Docs
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
