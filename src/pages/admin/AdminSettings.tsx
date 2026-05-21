import { 
  Bell, 
  Lock, 
  Palette,
  Globe,
  CreditCard,
  Shield,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const settingSections = [
  {
    title: 'General Settings',
    icon: Globe,
    settings: [
      { label: 'Canteen Name', type: 'text', value: 'University Canteen' },
      { label: 'Contact Email', type: 'email', value: 'canteen@uitu.edu.pk' },
      { label: 'Contact Phone', type: 'tel', value: '+92 321 1234567' },
    ],
  },
  {
    title: 'Payment Settings',
    icon: CreditCard,
    settings: [
      { label: 'Default Credit Limit', type: 'number', value: '50' },
      { label: 'Minimum Top-up Amount', type: 'number', value: '10' },
      { label: 'Maximum Wallet Balance', type: 'number', value: '500' },
    ],
  },
  {
    title: 'Notification Settings',
    icon: Bell,
    settings: [
      { label: 'Order Ready SMS', type: 'toggle', value: true },
      { label: 'Low Balance Alert', type: 'toggle', value: true },
      { label: 'Daily Summary Email', type: 'toggle', value: false },
    ],
  },
];

const AdminSettings = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-2xl text-foreground">Settings</h1>
        <Button variant="hero">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Settings Sections */}
      {settingSections.map((section) => (
        <div
          key={section.title}
          className="bg-card rounded-2xl border border-border/50 shadow-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <section.icon className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-display font-semibold text-lg">{section.title}</h2>
          </div>

          <div className="space-y-4">
            {section.settings.map((setting) => (
              <div key={setting.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <label className="text-sm font-medium text-foreground w-48">{setting.label}</label>
                {setting.type === 'toggle' ? (
                  <div className="flex items-center">
                    <button
                      className={`w-12 h-6 rounded-full transition-colors ${
                        setting.value ? 'bg-accent' : 'bg-muted'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform ${
                          setting.value ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                ) : (
                  <Input
                    type={setting.type}
                    defaultValue={setting.value as string}
                    className="flex-1 max-w-sm"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Security Section */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-display font-semibold text-lg">Security</h2>
        </div>

        <div className="space-y-4">
          <Button variant="secondary" className="w-full sm:w-auto">
            <Lock className="w-4 h-4 mr-2" />
            Change Admin Password
          </Button>
          <p className="text-sm text-muted-foreground">
            Last password change: 30 days ago
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
