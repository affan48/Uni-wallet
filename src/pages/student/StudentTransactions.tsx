import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockTransactions } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { useState } from 'react';

const filters = ['All', 'Credit', 'Debit', 'Refund'];

const StudentTransactions = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTransactions = mockTransactions.filter((tx) => {
    if (activeFilter === 'All') return true;
    return tx.type.toLowerCase() === activeFilter.toLowerCase();
  });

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
          <h1 className="font-display font-extrabold text-2xl text-foreground">Transaction History</h1>
          <p className="text-muted-foreground text-sm">All your transactions</p>
        </div>
        <Button variant="secondary" size="icon" className="rounded-xl">
          <Filter className="w-5 h-5" />
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeFilter === filter
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">📭</div>
            <p className="font-display font-bold text-foreground mb-2">No transactions found</p>
            <p className="text-muted-foreground text-sm">Try a different filter</p>
          </div>
        ) : (
          filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="premium-card rounded-2xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    tx.type === 'credit'
                      ? 'bg-success/10'
                      : tx.type === 'refund'
                      ? 'bg-warning/10'
                      : 'bg-destructive/10'
                  }`}
                >
                  {tx.type === 'credit' || tx.type === 'refund' ? (
                    <ArrowDownLeft
                      className={`w-5 h-5 ${tx.type === 'credit' ? 'text-success' : 'text-warning'}`}
                    />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-destructive" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{tx.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(tx.date, 'MMM d, yyyy • h:mm a')}
                  </p>
                </div>
              </div>
              <span
                className={`font-display font-bold text-lg ${
                  tx.type === 'credit'
                    ? 'text-success'
                    : tx.type === 'refund'
                    ? 'text-warning'
                    : 'text-destructive'
                }`}
              >
                {tx.type === 'debit' ? '-' : '+'}Rs. {tx.amount}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentTransactions;
