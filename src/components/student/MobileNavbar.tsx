import { House, UtensilsCrossed, ShoppingBag, Receipt, CircleUserRound } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';

const navItems = [
  { icon: House, label: 'Home', path: '/student' },
  { icon: UtensilsCrossed, label: 'Menu', path: '/student/menu' },
  { icon: ShoppingBag, label: 'Cart', path: '/student/cart' },
  { icon: Receipt, label: 'Orders', path: '/student/orders' },
  { icon: CircleUserRound, label: 'Profile', path: '/student/profile' },
];

const MobileNavbar = () => {
  const location = useLocation();
  const { itemCount } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border/50 shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.1)] safe-area-pb">
      <div className="flex items-center justify-around h-[72px] max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isCart = item.label === 'Cart';
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="relative">
                {isActive && (
                  <div className="absolute -inset-3 bg-primary/10 rounded-2xl -z-10" />
                )}
                <item.icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition-transform duration-300`} strokeWidth={isActive ? 2.5 : 2} />
                {isCart && itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold shadow-lg">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-semibold tracking-wide ${isActive ? 'text-primary' : ''}`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNavbar;
