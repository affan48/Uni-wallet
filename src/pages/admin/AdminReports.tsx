import { 
  BarChart3, 
  TrendingUp, 
  Calendar,
  Download,
  PieChart,
  LineChart
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const reports = [
  {
    title: 'Daily Sales Report',
    description: 'Daily revenue, orders, and popular items',
    icon: BarChart3,
    color: 'bg-accent/10 text-accent',
  },
  {
    title: 'Weekly Summary',
    description: 'Week-over-week performance comparison',
    icon: TrendingUp,
    color: 'bg-success/10 text-success',
  },
  {
    title: 'Monthly Revenue',
    description: 'Monthly trends and growth analysis',
    icon: LineChart,
    color: 'bg-primary/10 text-primary',
  },
  {
    title: 'Category Analysis',
    description: 'Sales breakdown by food category',
    icon: PieChart,
    color: 'bg-warning/10 text-warning',
  },
];

const AdminReports = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display font-bold text-2xl text-foreground">Reports & Analytics</h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Select Period
          </Button>
          <Button variant="hero" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {reports.map((report) => (
          <div
            key={report.title}
            className="bg-card rounded-2xl border border-border/50 shadow-card p-5 hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl ${report.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <report.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">{report.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Placeholders */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5">
          <h2 className="font-display font-semibold text-lg mb-4">Revenue Trend</h2>
          <div className="h-64 flex items-center justify-center bg-secondary/30 rounded-xl">
            <div className="text-center">
              <LineChart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Revenue trend chart</p>
              <p className="text-sm text-muted-foreground">(Connect backend for real data)</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border/50 shadow-card p-5">
          <h2 className="font-display font-semibold text-lg mb-4">Sales by Category</h2>
          <div className="h-64 flex items-center justify-center bg-secondary/30 rounded-xl">
            <div className="text-center">
              <PieChart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Category distribution chart</p>
              <p className="text-sm text-muted-foreground">(Connect backend for real data)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
