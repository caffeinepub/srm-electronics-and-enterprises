import { useParams } from '@tanstack/react-router';
import { useGetProductsByCategory } from '../hooks/useQueries';
import { useAddToCart } from '../hooks/useQueries';
import { Category } from '../backend';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';

const categoryLabels: Record<string, string> = {
  ledTVs: 'LED TVs',
  refrigerators: 'Refrigerators',
  washingMachines: 'Washing Machines',
  mobilePhones: 'Mobile Phones',
  laptopsTablets: 'Laptops & Tablets',
  kitchenAppliances: 'Kitchen Appliances',
  audioHomeTheater: 'Audio & Home Theater',
  fansCoolers: 'Fans & Coolers',
  invertersBatteries: 'Inverters & Batteries',
  accessoriesCables: 'Accessories & Cables',
};

export default function CategoryPage() {
  const { categoryId } = useParams({ from: '/category/$categoryId' });
  const { data: products = [], isLoading } = useGetProductsByCategory(categoryId as Category);
  const addToCart = useAddToCart();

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
    <div className="min-h-screen bg-background">
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">{categoryLabels[categoryId] || categoryId}</h1>

        {products.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No products found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="aspect-square">
                  <img
                    src={product.image.getDirectURL()}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {product.specifications}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-yellow-600 font-bold">{formatPrice(product.price)}</p>
                    {product.emiAvailable && (
                      <Badge variant="secondary" className="text-xs">EMI</Badge>
                    )}
                  </div>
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
