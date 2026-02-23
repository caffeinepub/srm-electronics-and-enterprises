import { useNavigate } from '@tanstack/react-router';
import { useIsCallerAdmin, useGetAllProducts, useGetAllOrders, useIsStripeConfigured } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingBag, Loader2 } from 'lucide-react';
import StripePaymentSetup from '../components/StripePaymentSetup';
import { OrderStatus } from '../backend';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { data: isAdmin = false, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: products = [] } = useGetAllProducts();
  const { data: orders = [] } = useGetAllOrders();
  const { data: stripeConfigured = false } = useIsStripeConfigured();

  const pendingOrders = orders.filter((order) => order.status === OrderStatus.pending).length;

  if (adminLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-6">You do not have admin privileges.</p>
        <Button onClick={() => navigate({ to: '/' })}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        {!stripeConfigured && <StripePaymentSetup />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Total Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{products.length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Total Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{orders.length}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {pendingOrders} pending
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          <Button
            className="w-full bg-yellow-500 hover:bg-yellow-600"
            onClick={() => navigate({ to: '/admin/products' })}
          >
            Manage Products
          </Button>
          <Button
            className="w-full bg-yellow-500 hover:bg-yellow-600"
            onClick={() => navigate({ to: '/admin/orders' })}
          >
            Manage Orders
          </Button>
        </div>
      </div>
    </div>
  );
}
