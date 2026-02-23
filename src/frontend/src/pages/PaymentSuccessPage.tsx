import { useNavigate } from '@tanstack/react-router';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { useClearCart } from '../hooks/useQueries';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const clearCart = useClearCart();

  useEffect(() => {
    clearCart.mutate();
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <CheckCircle className="h-20 w-20 text-green-500 mb-6" />
      <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
      <p className="text-muted-foreground text-center mb-8 max-w-md">
        Thank you for your order. Your payment has been processed successfully.
        You will receive a confirmation shortly.
      </p>
      <div className="flex gap-4">
        <Button
          onClick={() => navigate({ to: '/account' })}
          className="bg-yellow-500 hover:bg-yellow-600"
        >
          View Orders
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
