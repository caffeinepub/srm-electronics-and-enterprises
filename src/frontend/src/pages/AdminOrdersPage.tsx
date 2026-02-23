import { useGetAllOrders, useUpdateOrderStatus } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { OrderStatus } from '../backend';

export default function AdminOrdersPage() {
  const { data: orders = [], isLoading } = useGetAllOrders();
  const updateOrderStatus = useUpdateOrderStatus();

  const formatPrice = (price: bigint) => {
    return `₹${Number(price).toLocaleString('en-IN')}`;
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1000000).toLocaleString('en-IN');
  };

  const handleStatusChange = (orderId: string, status: string) => {
    const statusValue = status as OrderStatus;
    updateOrderStatus.mutate({ orderId, status: statusValue });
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
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Manage Orders</h1>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">No orders yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders
              .sort((a, b) => Number(b.timestamp - a.timestamp))
              .map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(order.timestamp)}
                        </p>
                      </div>
                      <p className="font-bold text-yellow-600">
                        {formatPrice(order.totalAmount)}
                      </p>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div>
                        <span className="text-sm text-muted-foreground">Customer:</span>
                        <p className="font-semibold">{order.customerName}</p>
                        <p className="text-sm">{order.customerPhone}</p>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Items:</span>
                        <p className="text-sm">{order.items.length} item(s)</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">
                        Order Status:
                      </label>
                      <Select
                        value={order.status}
                        onValueChange={(value) => handleStatusChange(order.id, value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={OrderStatus.pending}>Pending</SelectItem>
                          <SelectItem value={OrderStatus.confirmed}>Confirmed</SelectItem>
                          <SelectItem value={OrderStatus.processing}>Processing</SelectItem>
                          <SelectItem value={OrderStatus.shipped}>Shipped</SelectItem>
                          <SelectItem value={OrderStatus.delivered}>Delivered</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
