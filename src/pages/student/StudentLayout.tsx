import { Outlet } from 'react-router-dom';
import MobileNavbar from '@/components/student/MobileNavbar';
import { CartProvider } from '@/contexts/CartContext';

const StudentLayout = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background max-w-md mx-auto relative">
        <Outlet />
        <MobileNavbar />
      </div>
    </CartProvider>
  );
};

export default StudentLayout;
