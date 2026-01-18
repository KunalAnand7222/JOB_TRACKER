import { JobStatus } from '@/types/job';
import { StatCard } from './StatCard';

interface DashboardProps {
  totalJobs: number;
  statusCounts: Record<JobStatus, number>;
}

export const Dashboard = ({ totalJobs, statusCounts }: DashboardProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      <StatCard label="Total" count={totalJobs} status="total" />
      <StatCard label="Applied" count={statusCounts.Applied || 0} status="Applied" />
      <StatCard label="Interview" count={statusCounts.Interview || 0} status="Interview" />
      <StatCard label="Offer" count={statusCounts.Offer || 0} status="Offer" />
      <StatCard label="Rejected" count={statusCounts.Rejected || 0} status="Rejected" />
    </div>
  );
};
