import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetUserOrders } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, LogOut, Package } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { OrderStatus } from '../backend';

export default function AccountPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { identity, clear, login, isLoggingIn } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();
  const { data: orders = [], isLoading: ordersLoading } = useGetUserOrders();

  const isAuthenticated = !!identity;

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const formatPrice = (price: bigint) => {
    return `₹${Number(price).toLocaleString('en-IN')}`;
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1000000).toLocaleDateString('en-IN');
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.delivered:
        return 'text-green-600';
      case OrderStatus.shipped:
        return 'text-blue-600';
      case OrderStatus.processing:
        return 'text-yellow-600';
      case OrderStatus.confirmed:
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <Package className="h-20 w-20 text-muted-foreground mb-6" />
        <h1 className="text-2xl font-bold mb-4">Account</h1>
        <p className="text-muted-foreground text-center mb-6">
          Please login to view your orders and account details.
        </p>
        <Button
          onClick={login}
          disabled={isLoggingIn}
          className="bg-yellow-500 hover:bg-yellow-600"
        >
          {isLoggingIn ? 'Logging in...' : 'Login'}
        </Button>
      </div>
    );
  }

  if (profileLoading || ordersLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-4 py-6 max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">My Account</h1>
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        {userProfile && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-muted-foreground">Name:</span>
                  <p className="font-semibold">{userProfile.name}</p>
                </div>
                {userProfile.phone && (
                  <div>
                    <span className="text-sm text-muted-foreground">Phone:</span>
                    <p className="font-semibold">{userProfile.phone}</p>
                  </div>
                )}
                {userProfile.address && (
                  <div>
                    <span className="text-sm text-muted-foreground">Address:</span>
                    <p className="font-semibold">{userProfile.address}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <h2 className="text-xl font-bold mb-4">Order History</h2>
          {orders.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No orders yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders
                .sort((a, b) => Number(b.timestamp - a.timestamp))
                .map((order) => (
                  <Card
                    key={order.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => navigate({ to: `/order/${order.id}` })}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">Order #{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(order.timestamp)}
                          </p>
                        </div>
                        <span className={`text-sm font-semibold capitalize ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">
                          {order.items.length} item(s)
                        </p>
                        <p className="font-bold text-yellow-600">
                          {formatPrice(order.totalAmount)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
