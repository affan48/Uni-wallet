import { useState } from 'react';
import { Wallet2, Plus, CreditCard, Smartphone, Building2, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { currentUser } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const topUpAmounts = [500, 1000, 2000, 5000];

const paymentMethods = [
  { id: 'jazzcash', name: 'JazzCash', icon: Smartphone, color: 'bg-red-500' },
  { id: 'easypaisa', name: 'Easypaisa', icon: Smartphone, color: 'bg-green-500' },
  { id: 'card', name: 'Debit/Credit Card', icon: CreditCard, color: 'bg-blue-500' },
  { id: 'bank', name: 'Bank Transfer', icon: Building2, color: 'bg-purple-500' },
];

const StudentWallet = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handleTopUp = () => {
    const amount = selectedAmount || Number(customAmount);
    if (!amount || amount < 100) {
      toast.error('Minimum top-up amount is Rs. 100');
      return;
    }
    if (!selectedMethod) {
      toast.error('Please select a payment method');
      return;
    }
    toast.success(`Top-up of Rs. ${amount} initiated!`);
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
          <h1 className="font-display font-extrabold text-2xl text-foreground">Wallet & Payments</h1>
          <p className="text-muted-foreground text-sm">Manage your balance</p>
        </div>
      </div>

      {/* Balance Card */}
      <Card className="bg-primary text-primary-foreground border-0 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
              <Wallet2 className="w-6 h-6" />
            </div>
            <span className="font-semibold">Current Balance</span>
          </div>
          <p className="font-display text-4xl font-extrabold">Rs. {currentUser.walletBalance}</p>
        </CardContent>
      </Card>

      {/* Top Up Amount */}
      <div>
        <Label className="text-base font-bold text-foreground mb-3 block">Select Amount</Label>
        <div className="grid grid-cols-2 gap-3">
          {topUpAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => {
                setSelectedAmount(amount);
                setCustomAmount('');
              }}
              className={`p-4 rounded-2xl border-2 transition-all duration-300 font-bold text-lg ${
                selectedAmount === amount
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              Rs. {amount}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <Input
            type="number"
            placeholder="Or enter custom amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
            }}
            className="h-14 rounded-2xl text-center text-lg font-semibold"
          />
        </div>
      </div>

      {/* Payment Methods */}
      <div>
        <Label className="text-base font-bold text-foreground mb-3 block">Payment Method</Label>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 flex items-center gap-4 ${
                selectedMethod === method.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl ${method.color} flex items-center justify-center`}>
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-foreground flex-1 text-left">{method.name}</span>
              {selectedMethod === method.id && (
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Top Up Button */}
      <Button variant="hero" size="xl" className="w-full" onClick={handleTopUp}>
        <Plus className="w-5 h-5 mr-2" />
        Top Up Wallet
      </Button>
    </div>
  );
};

export default StudentWallet;
