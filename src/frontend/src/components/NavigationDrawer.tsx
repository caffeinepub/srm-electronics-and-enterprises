import { X, Home, Grid, Tag, Store, User, Shield } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function NavigationDrawer({ open, onClose }: NavigationDrawerProps) {
  const navigate = useNavigate();
  const { data: isAdmin = false } = useIsCallerAdmin();

  const handleNavigate = (path: string) => {
    navigate({ to: path });
    onClose();
  };

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/categories' },
    { icon: Tag, label: 'Offers', path: '/offers' },
    { icon: Store, label: 'Store Info', path: '/store-info' },
    { icon: User, label: 'Account', path: '/account' },
  ];

  if (isAdmin) {
    menuItems.push({ icon: Shield, label: 'Admin Panel', path: '/admin' });
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-72">
        <SheetHeader>
          <SheetTitle className="text-left">Menu</SheetTitle>
        </SheetHeader>
        <nav className="mt-6 space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.path}
              variant="ghost"
              className="w-full justify-start text-base"
              onClick={() => handleNavigate(item.path)}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
