import { useGetAllProducts } from '../hooks/useQueries';
import { useAddToCart } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function DealsSection() {
  const { data: products = [], isLoading } = useGetAllProducts();
  const addToCart = useAddToCart();

  const featuredProducts = products.slice(0, 10);

  const formatPrice = (price: bigint) => {
    return `₹${Number(price).toLocaleString('en-IN')}`;
  };

  const handleAddToCart = (productId: string) => {
    addToCart.mutate({ productId, quantity: 1n });
  };

  if (isLoading) {
    return (
      <div className="px-4 py-6">
        <h2 className="text-xl font-bold mb-4">Deals & Combos</h2>
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-bold mb-4">Deals & Combos</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-48 bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="aspect-square">
              <img
                src={product.image.getDirectURL()}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>
              <p className="text-yellow-600 font-bold mb-3">{formatPrice(product.price)}</p>
              <Button
                size="sm"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
                onClick={() => handleAddToCart(product.id)}
                disabled={addToCart.isPending}
              >
                Add
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
