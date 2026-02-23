import { useGetAllProducts } from '../hooks/useQueries';
import { useAddToCart } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Tag } from 'lucide-react';

export default function OffersPage() {
  const { data: products = [], isLoading } = useGetAllProducts();
  const addToCart = useAddToCart();

  const offerProducts = products.filter((p) => p.emiAvailable);

  const formatPrice = (price: bigint) => {
    return `₹${Number(price).toLocaleString('en-IN')}`;
  };

  const handleAddToCart = (productId: string) => {
    addToCart.mutate({ productId, quantity: 1n });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Tag className="h-6 w-6 text-yellow-600" />
          <h1 className="text-2xl font-bold">Special Offers</h1>
        </div>

        {offerProducts.length === 0 ? (
          <div className="text-center py-12">
            <Tag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No special offers available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {offerProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square relative">
                  <img
                    src={product.image.getDirectURL()}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-2 right-2 bg-yellow-500">
                    EMI Available
                  </Badge>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {product.specifications}
                  </p>
                  <p className="text-yellow-600 font-bold mb-3">{formatPrice(product.price)}</p>
                  <Button
                    size="sm"
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
                    onClick={() => handleAddToCart(product.id)}
                    disabled={addToCart.isPending}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
