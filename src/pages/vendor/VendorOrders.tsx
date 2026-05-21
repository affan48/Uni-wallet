import { useState } from 'react';
import { Check, X, ChefHat, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockOrders, Order } from '@/data/mockData';
import { format } from 'date-fns';
import { toast } from 'sonner';

const statusTabs = [
  { id: 'all', label: 'All Orders' },
  { id: 'placed', label: 'New' },
  { id: 'paid', label: 'Paid' },
  { id: 'preparing', label: 'Preparing' },
  { id: 'ready', label: 'Ready' },
];

const VendorOrders = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter((o) => o.status === activeTab);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    toast.success(`Order #${orderId} updated to ${newStatus}`);
  };

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    const flow: Record<Order['status'], Order['status'] | null> = {
      placed: 'paid',
      paid: 'preparing',
      preparing: 'ready',
      ready: 'collected',
      accepted: 'preparing',
      collected: null,
    };
    return flow[currentStatus];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display font-bold text-2xl text-foreground">Order Management</h1>
        <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-xl border border-border">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Live updates enabled</span>
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {statusTabs.map((tab) => {
          const count = tab.id === 'all' 
            ? orders.length 
            : orders.filter((o) => o.status === tab.id).length;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'gradient-bg-accent text-accent-foreground shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              <span className="font-medium text-sm">{tab.label}</span>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                activeTab === tab.id ? 'bg-white/20' : 'bg-muted'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden"
          >
            {/* Order Header */}
            <div className={`px-5 py-3 flex items-center justify-between ${
              order.status === 'ready' ? 'bg-success/10' :
              order.status === 'preparing' ? 'bg-warning/10' :
              order.status === 'paid' ? 'bg-accent/10' :
              'bg-muted/50'
            }`}>
              <div>
                <p className="font-semibold text-foreground">#{order.id}</p>
                <p className="text-xs text-muted-foreground">
                  {format(order.createdAt, 'h:mm a')}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                order.status === 'ready' ? 'bg-success text-success-foreground' :
                order.status === 'preparing' ? 'bg-warning text-warning-foreground' :
                order.status === 'paid' ? 'bg-accent text-accent-foreground' :
                'bg-muted text-muted-foreground'
              }`}>
                {order.status}
              </span>
            </div>

            {/* Customer Info */}
            <div className="px-5 py-3 border-b border-border">
              <p className="font-medium text-foreground">{order.userName}</p>
              <p className="text-sm text-muted-foreground capitalize">
                Payment: {order.paymentMethod}
              </p>
            </div>

            {/* Items */}
            <div className="px-5 py-3 space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <span className="text-foreground">
                    <span className="font-medium">{item.quantity}x</span> {item.name}
                  </span>
                  <span className="text-muted-foreground">
                    Rs. {(item.price * item.quantity).toFixed(0)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-bold gradient-text">Rs. {order.total.toFixed(0)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 py-3 bg-secondary/30 flex gap-2">
              {order.status !== 'collected' && order.status !== 'ready' && (
                <>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                    onClick={() => updateOrderStatus(order.id, 'placed')}
                  >
                    <X className="w-4 h-4 mr-1" />
                    Reject
                  </Button>
                  <Button
                    variant="hero"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      const next = getNextStatus(order.status);
                      if (next) updateOrderStatus(order.id, next);
                    }}
                  >
                    {order.status === 'paid' ? (
                      <>
                        <ChefHat className="w-4 h-4 mr-1" />
                        Start
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 mr-1" />
                        Accept
                      </>
                    )}
                  </Button>
                </>
              )}
              {order.status === 'ready' && (
                <Button
                  variant="hero"
                  size="sm"
                  className="w-full"
                  onClick={() => updateOrderStatus(order.id, 'collected')}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Mark Collected
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No orders in this category</p>
        </div>
      )}
    </div>
  );
};

export default VendorOrders;
