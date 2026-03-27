import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function PricingPage() {
  return (
    <div className="container py-16 md:py-24 lg:py-32 flex flex-col items-center">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center mb-12">
        <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl">Simple, transparent pricing</h1>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Start for free, scale when you need powerful monitoring and API access.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3 max-w-6xl">
        <Card className="border">
          <CardHeader>
            <CardTitle>Analyzer Free</CardTitle>
            <CardDescription>Perfect for evaluating the tool.</CardDescription>
            <div className="mt-4 font-bold text-4xl">$0<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>10 public URL analyses</li>
              <li>Basic validation checks</li>
              <li>No API access</li>
              <li>No monitors</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href="/signup" className="w-full">
              <Button variant="outline" className="w-full">Get Started</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="border-primary shadow-lg border-2 relative">
          <div className="absolute top-0 right-0 transform translate-x-1 -translate-y-1 bg-primary text-primary-foreground text-xs px-3 py-1 font-bold uppercase rounded-bl-lg rounded-tr-lg">
            Recommended
          </div>
          <CardHeader>
            <CardTitle>Growth</CardTitle>
            <CardDescription>For growing SEO & Engineering teams.</CardDescription>
            <div className="mt-4 font-bold text-4xl">$99<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>10,000 API analyses per month</li>
              <li>50 monitored URLs</li>
              <li>Webhook alerts</li>
              <li>Full API and Dashboard Access</li>
              <li>$0.01 per additional analysis</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href="/checkout" className="w-full">
              <Button className="w-full">Start 14-day Free Trial</Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="border">
          <CardHeader>
            <CardTitle>Partner / Agency</CardTitle>
            <CardDescription>For agencies managing multiple clients.</CardDescription>
            <div className="mt-4 font-bold text-4xl">$499<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>100,000 API analyses per month</li>
              <li>1,000 monitored URLs</li>
              <li>Priority Support</li>
              <li>Multiple workspace data isolation</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href="/book-demo" className="w-full">
              <Button variant="outline" className="w-full">Contact Sales</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
