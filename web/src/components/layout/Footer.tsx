import Link from 'next/link';
import { Globe } from 'lucide-react';

export function Footer() {
  const sections = [
    {
      title: "Product",
      links: [
        { label: "Intake", href: "#" },
        { label: "Plan", href: "#" },
        { label: "Build", href: "#" },
        { label: "Diffs", href: "#" },
        { label: "Monitor", href: "#" },
        { label: "Pricing", href: "/pricing" },
        { label: "Security", href: "#" },
      ],
    },
    {
      title: "Features",
      links: [
        { label: "Asks", href: "#" },
        { label: "Agents", href: "#" },
        { label: "Customer Requests", href: "#" },
        { label: "Insights", href: "#" },
        { label: "Mobile", href: "#" },
        { label: "Integrations", href: "#" },
        { label: "Changelog", href: "/changelog" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Customers", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Method", href: "#" },
        { label: "Quality", href: "#" },
        { label: "Brand", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Switch", href: "#" },
        { label: "Download", href: "#" },
        { label: "Documentation", href: "/docs" },
        { label: "Developers", href: "/docs/api" },
        { label: "Status", href: "/status" },
        { label: "Enterprise", href: "#" },
        { label: "Startups", href: "#" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Contact us", href: "#" },
        { label: "Community", href: "#" },
        { label: "X (Twitter)", href: "#" },
        { label: "GitHub", href: "#" },
        { label: "YouTube", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-8">
          {/* Logo Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 text-white opacity-80 hover:opacity-100 transition-opacity">
              <Globe className="w-5 h-5" />
            </Link>
          </div>

          {/* Nav Columns */}
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col space-y-4">
              <h3 className="text-sm font-semibold text-zinc-100 tracking-tight">{section.title}</h3>
              <ul className="flex flex-col space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-200 whitespace-nowrap"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-8 border-t border-transparent flex flex-wrap gap-6 text-sm text-zinc-600">
          <Link href="/legal/privacy" className="hover:text-zinc-400 transition-colors">Privacy</Link>
          <Link href="/legal/terms" className="hover:text-zinc-400 transition-colors">Terms</Link>
          <Link href="/legal/dpa" className="hover:text-zinc-400 transition-colors">DPA</Link>
        </div>
      </div>
    </footer>
  );
}
