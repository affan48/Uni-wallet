import { useState } from 'react';
import { ArrowLeft, Shield, Smartphone, Mail, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Student2FA = () => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  const handleToggle2FA = (enabled: boolean) => {
    if (enabled) {
      setShowSetup(true);
    } else {
      setIs2FAEnabled(false);
      toast.success('Two-factor authentication disabled');
    }
  };

  const handleVerify = () => {
    if (verificationCode.length !== 6) {
      toast.error('Please enter a 6-digit code');
      return;
    }
    setIs2FAEnabled(true);
    setShowSetup(false);
    setVerificationCode('');
    toast.success('Two-factor authentication enabled!');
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
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Two-Factor Auth</h1>
          <p className="text-muted-foreground text-sm">Add extra security</p>
        </div>
      </div>

      {/* Status Card */}
      <div className={`premium-card rounded-2xl p-6 ${is2FAEnabled ? 'ring-2 ring-success/30' : ''}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${is2FAEnabled ? 'bg-success/10' : 'bg-secondary'}`}>
              <Shield className={`w-7 h-7 ${is2FAEnabled ? 'text-success' : 'text-muted-foreground'}`} />
            </div>
            <div>
              <p className="font-display font-bold text-lg text-foreground">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">
                {is2FAEnabled ? 'Your account is protected' : 'Add an extra layer of security'}
              </p>
            </div>
          </div>
          <Switch checked={is2FAEnabled} onCheckedChange={handleToggle2FA} />
        </div>
      </div>

      {/* Setup Flow */}
      {showSetup && !is2FAEnabled && (
        <div className="space-y-4">
          <div className="premium-card rounded-2xl p-4">
            <h3 className="font-semibold text-foreground mb-4">Verify Your Phone</h3>
            <p className="text-sm text-muted-foreground mb-4">
              We'll send a verification code to your registered phone number ending in **67.
            </p>
            <Button variant="outline" className="w-full mb-4">
              <Smartphone className="w-4 h-4 mr-2" />
              Send Code via SMS
            </Button>
            <div className="space-y-2">
              <Input
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="h-12 rounded-xl text-center text-lg tracking-widest font-mono"
                maxLength={6}
              />
            </div>
          </div>
          <Button variant="hero" size="xl" className="w-full" onClick={handleVerify}>
            <Check className="w-5 h-5 mr-2" />
            Verify & Enable
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => setShowSetup(false)}>
            Cancel
          </Button>
        </div>
      )}

      {/* Methods */}
      {is2FAEnabled && (
        <div>
          <h2 className="font-display font-bold text-foreground mb-3">Authentication Methods</h2>
          <div className="space-y-3">
            <div className="premium-card rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">SMS</p>
                  <p className="text-xs text-muted-foreground">****1234567</p>
                </div>
              </div>
              <Check className="w-5 h-5 text-success" />
            </div>
            <div className="premium-card rounded-2xl p-4 flex items-center justify-between opacity-50">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-xs text-muted-foreground">Coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="premium-card rounded-2xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-foreground text-sm">Why use 2FA?</p>
          <p className="text-xs text-muted-foreground">
            Two-factor authentication adds an extra layer of security by requiring a code from your phone in addition to your password.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Student2FA;
