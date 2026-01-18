import { JobStatus } from '@/types/job';

interface StatCardProps {
  label: string;
  count: number;
  status?: JobStatus | 'total';
}

const getStatusColor = (status?: JobStatus | 'total'): string => {
  switch (status) {
    case 'Applied':
      return 'border-status-applied/30 bg-status-applied/5';
    case 'Interview':
      return 'border-status-interview/30 bg-status-interview/5';
    case 'Offer':
      return 'border-status-offer/30 bg-status-offer/5';
    case 'Rejected':
      return 'border-status-rejected/30 bg-status-rejected/5';
    default:
      return 'border-primary/30 bg-primary/5';
  }
};

const getTextColor = (status?: JobStatus | 'total'): string => {
  switch (status) {
    case 'Applied':
      return 'text-status-applied';
    case 'Interview':
      return 'text-status-interview';
    case 'Offer':
      return 'text-status-offer';
    case 'Rejected':
      return 'text-status-rejected';
    default:
      return 'text-primary';
  }
};

export const StatCard = ({ label, count, status }: StatCardProps) => {
  return (
    <div
      className={`glass-card p-6 border-2 transition-all duration-300 hover:scale-[1.02] ${getStatusColor(status)}`}
    >
      <p className="text-muted-foreground text-sm font-medium uppercase tracking-wider mb-2">
        {label}
      </p>
      <p className={`text-4xl font-mono font-bold ${getTextColor(status)}`}>
        {count}
      </p>
    </div>
  );
};
