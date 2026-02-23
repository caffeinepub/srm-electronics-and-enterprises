import { Menu, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetCart } from '../hooks/useQueries';
import NavigationDrawer from './NavigationDrawer';
import { Button } from '@/components/ui/button';

export default function TopBar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const { data: cart = [] } = useGetCart();

  const cartItemCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDrawerOpen(true)}
            className="text-foreground"
          >
            <Menu className="h-6 w-6" />
          </Button>

          <h1 className="text-lg font-bold text-foreground">SRM Electronics</h1>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: '/cart' })}
            className="relative text-foreground"
          >
            <ShoppingCart className="h-6 w-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>
      </header>
      <div className="h-14" />
      <NavigationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
