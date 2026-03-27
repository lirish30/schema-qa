import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function CheckoutPage() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Subscribe to Growth Plan</CardTitle>
        <CardDescription>
          You are upgrading to the Growth tier at $99/mo. 
        </CardDescription>
      </CardHeader>
      <form action="/app/overview">
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Cardholder Name</Label>
            <Input id="name" name="name" type="text" placeholder="John Doe" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="card">Card Information</Label>
            <Input id="card" name="card" type="text" placeholder="4242 4242 4242 4242" required />
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            This is a simulated checkout. Clicking subscribe will grant you access.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between space-x-2 border-t pt-4">
          <Link href="/pricing"><Button variant="ghost">Cancel</Button></Link>
          <Button type="submit">Subscribe</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
