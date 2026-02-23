import { useNavigate } from '@tanstack/react-router';
import { useGetCart, useUpdateCartItem, useRemoveFromCart, useCalculateCartTotal } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, Loader2 } from 'lucide-react';

export default function CartPage() {
  const navigate = useNavigate();
  const { data: cart = [], isLoading } = useGetCart();
  const { data: total = 0n } = useCalculateCartTotal();
  const updateCartItem = useUpdateCartItem();
  const removeFromCart = useRemoveFromCart();

  const formatPrice = (price: bigint) => {
    return `₹${Number(price).toLocaleString('en-IN')}`;
  };

  const handleUpdateQuantity = (productId: string, currentQuantity: bigint, delta: number) => {
    const newQuantity = Number(currentQuantity) + delta;
    if (newQuantity > 0) {
      updateCartItem.mutate({ productId, quantity: BigInt(newQuantity) });
    }
  };

  const handleRemove = (productId: string) => {
    removeFromCart.mutate(productId);
  };

  const handleCheckout = () => {
    navigate({ to: '/checkout' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">Add some products to get started!</p>
        <Button
          onClick={() => navigate({ to: '/' })}
          className="bg-yellow-500 hover:bg-yellow-600"
        >
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

        <div className="space-y-4 mb-6">
          {cart.map((item) => (
            <div key={item.productId} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{item.name}</h3>
                  <p className="text-yellow-600 font-bold mb-3">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleUpdateQuantity(item.productId, item.quantity, -1)}
                      disabled={updateCartItem.isPending}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-semibold w-8 text-center">{Number(item.quantity)}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleUpdateQuantity(item.productId, item.quantity, 1)}
                      disabled={updateCartItem.isPending}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => handleRemove(item.productId)}
                  disabled={removeFromCart.isPending}
                  className="text-destructive"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-yellow-600">{formatPrice(total)}</span>
          </div>
          <Button
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
