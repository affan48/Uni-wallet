import { ArrowLeft, Smartphone, Laptop, Tablet, MoreVertical, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useState } from 'react';

interface Device {
  id: string;
  name: string;
  type: 'mobile' | 'desktop' | 'tablet';
  lastActive: string;
  location: string;
  current: boolean;
}

const initialDevices: Device[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    type: 'mobile',
    lastActive: 'Active now',
    location: 'Karachi, Pakistan',
    current: true,
  },
  {
    id: '2',
    name: 'MacBook Pro',
    type: 'desktop',
    lastActive: '2 hours ago',
    location: 'Karachi, Pakistan',
    current: false,
  },
  {
    id: '3',
    name: 'iPad Air',
    type: 'tablet',
    lastActive: '3 days ago',
    location: 'Lahore, Pakistan',
    current: false,
  },
];

const getDeviceIcon = (type: string) => {
  switch (type) {
    case 'mobile':
      return Smartphone;
    case 'desktop':
      return Laptop;
    case 'tablet':
      return Tablet;
    default:
      return Smartphone;
  }
};

const StudentDevices = () => {
  const [devices, setDevices] = useState(initialDevices);

  const handleRemoveDevice = (id: string) => {
    setDevices(devices.filter(d => d.id !== id));
    toast.success('Device removed successfully');
  };

  const handleRemoveAll = () => {
    setDevices(devices.filter(d => d.current));
    toast.success('All other devices logged out');
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/settings">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="font-display font-extrabold text-2xl text-foreground">Linked Devices</h1>
          <p className="text-muted-foreground text-sm">{devices.length} devices connected</p>
        </div>
      </div>

      {/* Current Device */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">This Device</h2>
        {devices.filter(d => d.current).map(device => {
          const Icon = getDeviceIcon(device.type);
          return (
            <div key={device.id} className="premium-card rounded-2xl p-4 flex items-center gap-4 ring-2 ring-primary/20">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-foreground">{device.name}</p>
                  <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                    Current
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{device.location}</p>
              </div>
              <Check className="w-5 h-5 text-success" />
            </div>
          );
        })}
      </div>

      {/* Other Devices */}
      {devices.filter(d => !d.current).length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-foreground">Other Devices</h2>
            <Button variant="ghost" size="sm" onClick={handleRemoveAll} className="text-destructive font-semibold">
              Log out all
            </Button>
          </div>
          <div className="space-y-3">
            {devices.filter(d => !d.current).map(device => {
              const Icon = getDeviceIcon(device.type);
              return (
                <div key={device.id} className="premium-card rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{device.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {device.lastActive} • {device.location}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveDevice(device.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="premium-card rounded-2xl p-4 bg-secondary/50">
        <p className="text-sm text-muted-foreground">
          If you see a device you don't recognize, remove it immediately and change your password.
        </p>
      </div>
    </div>
  );
};

export default StudentDevices;
