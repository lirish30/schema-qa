import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function UsageBillingPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Usage & Billing</h1>
          <p className="text-muted-foreground mt-1">Manage your plan, payment methods, and monitor API consumption.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-primary border-2">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
            <CardDescription>You are on the <span className="font-bold text-primary">Growth</span> tier.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-end border-b pb-4">
              <div>
                <div className="text-3xl font-bold">$99<span className="text-lg text-muted-foreground">/mo</span></div>
                <div className="text-sm text-muted-foreground mt-1">Renews Nov 1, 2026</div>
              </div>
              <Button variant="outline">Manage in Stripe</Button>
            </div>
            
            <div className="pt-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">API Analyses</span>
                <span>8,420 / 10,000</span>
              </div>
              <Progress value={84} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">Overage is billed at $0.01 per additional analysis.</p>
            </div>

            <div className="pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Active Monitors</span>
                <span>14 / 50</span>
              </div>
              <Progress value={28} className="h-2" />
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50">
            <Button className="w-full">Upgrade Plan</Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Invoices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "Oct 1, 2026", amount: "$99.00", status: "Paid" },
                  { date: "Sep 1, 2026", amount: "$99.00", status: "Paid" },
                  { date: "Aug 1, 2026", amount: "$99.00", status: "Paid" },
                ].map((inv, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                    <div>
                      <div className="font-medium">{inv.date}</div>
                      <div className="text-muted-foreground text-xs">Standard monthly charge</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold">{inv.amount}</span>
                      <Button variant="ghost" size="sm" className="h-6">PDF</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="bg-muted p-2 rounded">
                  <span className="font-bold">VISA</span>
                </div>
                <div>
                  <div className="font-medium text-sm">Visa ending in 4242</div>
                  <div className="text-xs text-muted-foreground">Expires 12/28</div>
                </div>
              </div>
              <Button variant="link" className="px-0 mt-2">Update payment method</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
