import { Wallet2, ScanLine, BellRing, ArrowRight, TrendingUp, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { currentUser, menuItems, mockOrders } from '@/data/mockData';
import MenuCard from '@/components/student/MenuCard';

const StudentHome = () => {
  const popularItems = menuItems.slice(0, 4);
  const activeOrder = mockOrders.find(o => o.status !== 'collected' && o.userId === currentUser.id);

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Welcome back,</p>
          <h1 className="font-display font-extrabold text-2xl text-foreground">
            {currentUser.name.split(' ')[0]} 👋
          </h1>
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <BellRing className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-primary border-2 border-white" />
        </Button>
      </div>

      {/* Wallet Card */}
      <div className="bg-primary rounded-3xl p-6 text-primary-foreground relative overflow-hidden shadow-xl">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/20 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
              <Wallet2 className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-white/90">Wallet Balance</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="font-display text-4xl font-extrabold">Rs. {currentUser.walletBalance}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2.5 py-1 rounded-full bg-success/20 text-success text-xs font-semibold">
                  Credit: Rs. {currentUser.creditLimit - currentUser.creditUsed}
                </span>
              </div>
            </div>
            <Link to="/student/wallet">
              <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm font-semibold">
                Top Up
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/student/menu" className="premium-card rounded-2xl p-5 group">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <ScanLine className="w-6 h-6 text-primary-foreground" />
          </div>
          <h3 className="font-display font-bold text-foreground">Scan & Order</h3>
          <p className="text-xs text-muted-foreground mt-1">Scan table QR code</p>
        </Link>
        
        <Link to="/student/orders" className="premium-card rounded-2xl p-5 group">
          <div className="w-12 h-12 rounded-2xl bg-success flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-display font-bold text-foreground">Track Order</h3>
          <p className="text-xs text-muted-foreground mt-1">{activeOrder ? `#${activeOrder.id}` : 'No active order'}</p>
        </Link>
      </div>

      {/* Active Order Banner */}
      {activeOrder && (
        <Link to="/student/orders" className="block">
          <div className="bg-primary rounded-2xl p-5 flex items-center justify-between shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <span className="text-2xl">🍽️</span>
              </div>
              <div>
                <p className="font-display font-bold text-primary-foreground">Order #{activeOrder.id}</p>
                <p className="text-sm text-primary-foreground/80 capitalize font-medium">{activeOrder.status}</p>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-primary-foreground" />
          </div>
        </Link>
      )}

      {/* Popular Items */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-gold" />
            <h2 className="font-display font-bold text-lg text-foreground">Popular Today</h2>
          </div>
          <Link to="/student/menu" className="text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-300">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {popularItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
