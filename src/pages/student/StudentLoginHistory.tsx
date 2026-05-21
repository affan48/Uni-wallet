import { ArrowLeft, MapPin, Monitor, Smartphone, AlertTriangle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

interface LoginEntry {
  id: string;
  device: string;
  deviceType: 'mobile' | 'desktop';
  location: string;
  ip: string;
  time: Date;
  success: boolean;
  current: boolean;
}

const loginHistory: LoginEntry[] = [
  {
    id: '1',
    device: 'iPhone 15 Pro',
    deviceType: 'mobile',
    location: 'Karachi, Pakistan',
    ip: '182.181.xxx.xxx',
    time: new Date(),
    success: true,
    current: true,
  },
  {
    id: '2',
    device: 'Chrome on MacBook',
    deviceType: 'desktop',
    location: 'Karachi, Pakistan',
    ip: '182.181.xxx.xxx',
    time: new Date(Date.now() - 1000 * 60 * 60 * 2),
    success: true,
    current: false,
  },
  {
    id: '3',
    device: 'Safari on iPad',
    deviceType: 'mobile',
    location: 'Lahore, Pakistan',
    ip: '39.32.xxx.xxx',
    time: new Date(Date.now() - 1000 * 60 * 60 * 24),
    success: true,
    current: false,
  },
  {
    id: '4',
    device: 'Unknown Device',
    deviceType: 'desktop',
    location: 'Mumbai, India',
    ip: '103.21.xxx.xxx',
    time: new Date(Date.now() - 1000 * 60 * 60 * 48),
    success: false,
    current: false,
  },
  {
    id: '5',
    device: 'Chrome on Windows',
    deviceType: 'desktop',
    location: 'Karachi, Pakistan',
    ip: '182.181.xxx.xxx',
    time: new Date(Date.now() - 1000 * 60 * 60 * 72),
    success: true,
    current: false,
  },
];

const StudentLoginHistory = () => {
  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/settings">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Login History</h1>
          <p className="text-muted-foreground text-sm">Recent account activity</p>
        </div>
      </div>

      {/* Warning for failed attempts */}
      {loginHistory.some(l => !l.success) && (
        <div className="premium-card rounded-2xl p-4 flex items-start gap-3 bg-warning/10 border border-warning/20">
          <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-foreground text-sm">Suspicious Activity Detected</p>
            <p className="text-xs text-muted-foreground">
              There was a failed login attempt from an unknown location. If this wasn't you, consider changing your password.
            </p>
          </div>
        </div>
      )}

      {/* Login History List */}
      <div className="space-y-3">
        {loginHistory.map((entry) => (
          <div
            key={entry.id}
            className={`premium-card rounded-2xl p-4 ${
              !entry.success ? 'border border-destructive/30 bg-destructive/5' : ''
            } ${entry.current ? 'ring-2 ring-primary/20' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  !entry.success
                    ? 'bg-destructive/10'
                    : entry.current
                    ? 'bg-primary/10'
                    : 'bg-secondary'
                }`}
              >
                {entry.deviceType === 'mobile' ? (
                  <Smartphone
                    className={`w-5 h-5 ${
                      !entry.success ? 'text-destructive' : entry.current ? 'text-primary' : 'text-foreground'
                    }`}
                  />
                ) : (
                  <Monitor
                    className={`w-5 h-5 ${
                      !entry.success ? 'text-destructive' : entry.current ? 'text-primary' : 'text-foreground'
                    }`}
                  />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-foreground">{entry.device}</p>
                  {entry.current && (
                    <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                      Current
                    </span>
                  )}
                  {!entry.success && (
                    <span className="px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold">
                      Failed
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{entry.location}</span>
                  <span>•</span>
                  <span>{entry.ip}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {format(entry.time, 'MMM d, yyyy • h:mm a')}
                </p>
              </div>
              {entry.success && !entry.current && <Check className="w-5 h-5 text-success shrink-0" />}
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="premium-card rounded-2xl p-4 bg-secondary/50">
        <p className="text-sm text-muted-foreground">
          We only keep login history for the past 30 days. For your security, we recommend reviewing this regularly.
        </p>
      </div>
    </div>
  );
};

export default StudentLoginHistory;
