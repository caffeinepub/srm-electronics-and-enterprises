import { useState } from 'react';
import { useSetStripeConfiguration } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function StripePaymentSetup() {
  const [secretKey, setSecretKey] = useState('');
  const [countries, setCountries] = useState('IN,US,GB');
  const setStripeConfig = useSetStripeConfiguration();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!secretKey.trim()) {
      toast.error('Please enter Stripe secret key');
      return;
    }

    const allowedCountries = countries
      .split(',')
      .map((c) => c.trim().toUpperCase())
      .filter((c) => c.length === 2);

    if (allowedCountries.length === 0) {
      toast.error('Please enter at least one country code');
      return;
    }

    setStripeConfig.mutate({
      secretKey: secretKey.trim(),
      allowedCountries,
    });
  };

  return (
    <Card className="mb-6 border-yellow-500">
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-yellow-600" />
          <CardTitle>Stripe Payment Setup Required</CardTitle>
        </div>
        <CardDescription>
          Configure Stripe to enable payment processing for your store.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="secretKey">Stripe Secret Key *</Label>
            <Input
              id="secretKey"
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="sk_test_..."
              required
            />
          </div>

          <div>
            <Label htmlFor="countries">Allowed Countries (comma-separated) *</Label>
            <Input
              id="countries"
              value={countries}
              onChange={(e) => setCountries(e.target.value)}
              placeholder="IN,US,GB"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Enter 2-letter country codes (e.g., IN for India, US for United States)
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600"
            disabled={setStripeConfig.isPending}
          >
            {setStripeConfig.isPending ? 'Configuring...' : 'Configure Stripe'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
