import { JobStatus } from '@/types/job';

interface StatusBadgeProps {
  status: JobStatus;
}

const statusStyles: Record<JobStatus, string> = {
  Applied: 'status-badge status-applied',
  Interview: 'status-badge status-interview',
  Offer: 'status-badge status-offer',
  Rejected: 'status-badge status-rejected',
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return <span className={statusStyles[status]}>{status}</span>;
};
