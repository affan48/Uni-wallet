import { ArrowLeft, Bell, Check, Trash2, ShoppingBag, Wallet2, Gift, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';

interface Notification {
  id: string;
  type: 'order' | 'wallet' | 'promo' | 'alert';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: '1',
    type: 'order',
    title: 'Order Ready! 🎉',
    message: 'Your order #ORD003 is ready for pickup at Counter 2',
    time: '2 min ago',
    read: false,
  },
  {
    id: '2',
    type: 'wallet',
    title: 'Wallet Top-up Successful',
    message: 'Rs. 1,000 has been added to your wallet',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    type: 'promo',
    title: 'Special Offer! 🔥',
    message: 'Get 20% off on all beverages today',
    time: '3 hours ago',
    read: true,
  },
  {
    id: '4',
    type: 'order',
    title: 'Order Confirmed',
    message: 'Your order #ORD002 has been accepted by the kitchen',
    time: 'Yesterday',
    read: true,
  },
  {
    id: '5',
    type: 'alert',
    title: 'Credit Reminder',
    message: 'Your credit payment of Rs. 500 is due in 3 days',
    time: '2 days ago',
    read: true,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'order':
      return ShoppingBag;
    case 'wallet':
      return Wallet2;
    case 'promo':
      return Gift;
    case 'alert':
      return AlertCircle;
    default:
      return Bell;
  }
};

const getIconColor = (type: string) => {
  switch (type) {
    case 'order':
      return 'bg-primary/10 text-primary';
    case 'wallet':
      return 'bg-success/10 text-success';
    case 'promo':
      return 'bg-gold/10 text-gold';
    case 'alert':
      return 'bg-warning/10 text-warning';
    default:
      return 'bg-secondary text-foreground';
  }
};

const StudentNotifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    toast.success('Notification deleted');
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/profile">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="font-display font-extrabold text-2xl text-foreground">Notifications</h1>
          <p className="text-muted-foreground text-sm">
            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllRead} className="text-primary font-semibold">
            <Check className="w-4 h-4 mr-1" />
            Mark all read
          </Button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔔</div>
            <p className="font-display font-bold text-foreground mb-2">No notifications</p>
            <p className="text-muted-foreground text-sm">You're all caught up!</p>
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon = getIcon(notification.type);
            return (
              <div
                key={notification.id}
                className={`premium-card rounded-2xl p-4 flex gap-4 transition-all ${
                  !notification.read ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getIconColor(
                    notification.type
                  )}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-foreground">{notification.title}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                      className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{notification.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StudentNotifications;
