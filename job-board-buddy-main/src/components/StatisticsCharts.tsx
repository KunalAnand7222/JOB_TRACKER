import { Job, JobStatus } from '@/types/job';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts';

interface StatisticsChartsProps {
  jobs: Job[];
}

const STATUS_COLORS: Record<JobStatus, string> = {
  Applied: 'hsl(45, 93%, 47%)',
  Interview: 'hsl(210, 100%, 50%)',
  Offer: 'hsl(142, 76%, 45%)',
  Rejected: 'hsl(0, 72%, 51%)',
};

export const StatisticsCharts = ({ jobs }: StatisticsChartsProps) => {
  // Status distribution data
  const statusData = (['Applied', 'Interview', 'Offer', 'Rejected'] as JobStatus[]).map(status => ({
    name: status,
    value: jobs.filter(job => job.status === status).length,
    color: STATUS_COLORS[status],
  }));

  // Applications over time (last 30 days)
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return date.toISOString().split('T')[0];
  });

  const timelineData = last30Days.map(date => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    count: jobs.filter(job => job.dateApplied === date).length,
  }));

  // Top companies
  const companyCount = jobs.reduce((acc, job) => {
    acc[job.company] = (acc[job.company] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCompanies = Object.entries(companyCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([company, count]) => ({ company, count }));

  // Success rate calculation
  const totalDecided = jobs.filter(j => j.status === 'Offer' || j.status === 'Rejected').length;
  const successRate = totalDecided > 0 
    ? Math.round((jobs.filter(j => j.status === 'Offer').length / totalDecided) * 100) 
    : 0;

  const interviewRate = jobs.length > 0
    ? Math.round((jobs.filter(j => j.status === 'Interview' || j.status === 'Offer').length / jobs.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-mono font-bold text-primary">{jobs.length}</p>
          <p className="text-sm text-muted-foreground">Total Applications</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-mono font-bold text-status-interview">{interviewRate}%</p>
          <p className="text-sm text-muted-foreground">Interview Rate</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-mono font-bold text-status-offer">{successRate}%</p>
          <p className="text-sm text-muted-foreground">Success Rate</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-mono font-bold text-foreground">
            {jobs.filter(j => j.status === 'Interview').length}
          </p>
          <p className="text-sm text-muted-foreground">Active Interviews</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Status Distribution Pie Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
            Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData.filter(d => d.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(120, 10%, 7%)',
                  border: '1px solid hsl(120, 15%, 18%)',
                  borderRadius: '8px',
                  color: 'hsl(120, 20%, 95%)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {statusData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Companies Bar Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
            Top Companies
          </h3>
          {topCompanies.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topCompanies} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="company"
                  width={100}
                  tick={{ fill: 'hsl(120, 10%, 55%)', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(120, 10%, 7%)',
                    border: '1px solid hsl(120, 15%, 18%)',
                    borderRadius: '8px',
                    color: 'hsl(120, 20%, 95%)',
                  }}
                />
                <Bar dataKey="count" fill="hsl(142, 76%, 45%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
              No data available
            </div>
          )}
        </div>
      </div>

      {/* Applications Timeline */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-mono font-semibold text-foreground mb-4">
          Applications Timeline (Last 30 Days)
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(120, 15%, 18%)" />
            <XAxis
              dataKey="date"
              tick={{ fill: 'hsl(120, 10%, 55%)', fontSize: 10 }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: 'hsl(120, 10%, 55%)', fontSize: 12 }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(120, 10%, 7%)',
                border: '1px solid hsl(120, 15%, 18%)',
                borderRadius: '8px',
                color: 'hsl(120, 20%, 95%)',
              }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="hsl(142, 76%, 45%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(142, 76%, 45%)', strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
