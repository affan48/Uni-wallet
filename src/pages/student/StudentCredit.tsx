import { CreditCard, ArrowLeft, AlertCircle, Check, Clock, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { currentUser } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const creditTiers = [
  { limit: 2000, requirement: 'New User', color: 'bg-secondary' },
  { limit: 5000, requirement: '10+ Orders', color: 'bg-primary' },
  { limit: 10000, requirement: '50+ Orders', color: 'bg-gold' },
];

const StudentCredit = () => {
  const creditUsedPercentage = (currentUser.creditUsed / currentUser.creditLimit) * 100;
  const availableCredit = currentUser.creditLimit - currentUser.creditUsed;

  const handleApplyCredit = () => {
    toast.success('Credit application submitted! We will review within 24 hours.');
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
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Micro-Credit</h1>
          <p className="text-muted-foreground text-sm">Buy now, pay later</p>
        </div>
      </div>

      {/* Credit Status Card */}
      <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-success/20 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Available Credit</p>
              <p className="font-display text-3xl font-extrabold text-success">Rs. {availableCredit}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Used</span>
              <span className="font-semibold text-foreground">Rs. {currentUser.creditUsed} / Rs. {currentUser.creditLimit}</span>
            </div>
            <Progress value={creditUsedPercentage} className="h-3 rounded-full" />
          </div>
        </CardContent>
      </Card>

      {/* How it Works */}
      <div>
        <h2 className="font-display font-bold text-lg text-foreground mb-4">How it Works</h2>
        <div className="space-y-3">
          <div className="premium-card rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="font-bold text-primary">1</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">Order with Credit</p>
              <p className="text-sm text-muted-foreground">Use credit when wallet balance is low</p>
            </div>
          </div>
          <div className="premium-card rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="font-bold text-primary">2</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">Enjoy Your Meal</p>
              <p className="text-sm text-muted-foreground">No interest for 7 days</p>
            </div>
          </div>
          <div className="premium-card rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="font-bold text-primary">3</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">Repay Anytime</p>
              <p className="text-sm text-muted-foreground">Auto-deduct from next wallet top-up</p>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Tiers */}
      <div>
        <h2 className="font-display font-bold text-lg text-foreground mb-4">Credit Tiers</h2>
        <div className="space-y-3">
          {creditTiers.map((tier, index) => (
            <div
              key={tier.limit}
              className={`premium-card rounded-2xl p-4 flex items-center justify-between ${
                currentUser.creditLimit === tier.limit ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${tier.color} flex items-center justify-center`}>
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Rs. {tier.limit}</p>
                  <p className="text-sm text-muted-foreground">{tier.requirement}</p>
                </div>
              </div>
              {currentUser.creditLimit === tier.limit && (
                <div className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  Current
                </div>
              )}
              {currentUser.creditLimit < tier.limit && (
                <Clock className="w-5 h-5 text-muted-foreground" />
              )}
              {currentUser.creditLimit > tier.limit && (
                <Check className="w-5 h-5 text-success" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Apply for Higher Limit */}
      <div className="premium-card rounded-2xl p-4 flex items-start gap-4">
        <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-semibold text-foreground text-sm">Need a higher limit?</p>
          <p className="text-xs text-muted-foreground mb-3">Complete more orders to unlock higher credit tiers automatically.</p>
          <Button variant="outline" size="sm" onClick={handleApplyCredit}>
            Request Review
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentCredit;
