import { useNavigate } from '@tanstack/react-router';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PaymentFailurePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <XCircle className="h-20 w-20 text-destructive mb-6" />
      <h1 className="text-3xl font-bold mb-4">Payment Failed</h1>
      <p className="text-muted-foreground text-center mb-8 max-w-md">
        Your payment was not completed. Please try again or contact support if the problem persists.
      </p>
      <div className="flex gap-4">
        <Button
          onClick={() => navigate({ to: '/cart' })}
          className="bg-yellow-500 hover:bg-yellow-600"
        >
          Return to Cart
        </Button>
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="outline"
        >
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}
