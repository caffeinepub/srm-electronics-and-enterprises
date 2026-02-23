import { Home, Grid, Tag, ShoppingCart, User } from 'lucide-react';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useGetCart } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';

export default function BottomNav() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const { data: cart = [] } = useGetCart();

  const cartItemCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
  const currentPath = routerState.location.pathname;

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/categories' },
    { icon: Tag, label: 'Offers', path: '/offers' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: cartItemCount },
    { icon: User, label: 'Account', path: '/account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-lg">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          return (
            <Button
              key={item.path}
              variant="ghost"
              className={`flex flex-col items-center justify-center h-full flex-1 relative ${
                isActive ? 'text-yellow-600' : 'text-muted-foreground'
              }`}
              onClick={() => navigate({ to: item.path })}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-yellow-600' : ''}`} />
              <span className="text-xs mt-1">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-1 right-1/4 bg-yellow-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
