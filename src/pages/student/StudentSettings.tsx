import { ArrowLeft, User, Lock, Bell, Globe, Shield, Smartphone, ChevronRight, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Link } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { toast } from 'sonner';

const StudentSettings = () => {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: false,
    creditReminders: true,
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success('Settings updated');
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', path: '/student/edit-profile' },
        { icon: Lock, label: 'Change Password', path: '/student/change-password' },
        { icon: Smartphone, label: 'Linked Devices', path: '/student/devices' },
      ],
    },
    {
      title: 'Security',
      items: [
        { icon: Shield, label: 'Two-Factor Authentication', path: '/student/2fa' },
        { icon: Lock, label: 'Login History', path: '/student/login-history' },
      ],
    },
  ];

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/profile">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your preferences</p>
        </div>
      </div>

      {/* Appearance */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">Appearance</h2>
        <div className="premium-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </div>
              <div>
                <p className="font-semibold text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Toggle dark/light theme</p>
              </div>
            </div>
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">Notifications</h2>
        <div className="premium-card rounded-2xl divide-y divide-border">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Order Updates</p>
                <p className="text-xs text-muted-foreground">Get notified about order status</p>
              </div>
            </div>
            <Switch
              checked={notifications.orderUpdates}
              onCheckedChange={() => handleToggle('orderUpdates')}
            />
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Promotions</p>
                <p className="text-xs text-muted-foreground">Receive offers and deals</p>
              </div>
            </div>
            <Switch
              checked={notifications.promotions}
              onCheckedChange={() => handleToggle('promotions')}
            />
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-warning/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Credit Reminders</p>
                <p className="text-xs text-muted-foreground">Payment due notifications</p>
              </div>
            </div>
            <Switch
              checked={notifications.creditReminders}
              onCheckedChange={() => handleToggle('creditReminders')}
            />
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section) => (
        <div key={section.title}>
          <h2 className="font-display font-bold text-foreground mb-3">{section.title}</h2>
          <div className="premium-card rounded-2xl divide-y divide-border">
            {section.items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <span className="font-semibold text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentSettings;
