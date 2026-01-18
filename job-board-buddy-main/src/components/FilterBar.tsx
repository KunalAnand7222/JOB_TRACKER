import { JobStatus } from '@/types/job';
import { Search, Filter } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: JobStatus | 'All';
  onFilterChange: (status: JobStatus | 'All') => void;
}

const statuses: (JobStatus | 'All')[] = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export const FilterBar = ({
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterChange,
}: FilterBarProps) => {
  return (
    <div className="glass-card p-4 flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search by company or position..."
          className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex items-center gap-2">
        <Filter size={18} className="text-muted-foreground" />
        <div className="flex gap-1 flex-wrap">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => onFilterChange(status)}
              className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                filterStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
