import { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Schema QA | Structured Data QA & Monitoring",
  description: "Find issues in your structured data before deploy. Monitor for semantic drift after deploy.",
  openGraph: {
    title: "Schema QA | Structured Data QA & Monitoring",
    description: "Catch structured-data issues before they ship. Detect markup drift after deploy.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}
