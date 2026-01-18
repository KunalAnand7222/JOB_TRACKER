import { useState } from 'react';
import { Job, JobStatus } from '@/types/job';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface CalendarViewProps {
  jobs: Job[];
  onJobClick: (job: Job) => void;
}

const statusColors: Record<JobStatus, string> = {
  Applied: 'bg-status-applied/20 border-status-applied',
  Interview: 'bg-status-interview/20 border-status-interview',
  Offer: 'bg-status-offer/20 border-status-offer',
  Rejected: 'bg-status-rejected/20 border-status-rejected',
};

export const CalendarView = ({ jobs, onJobClick }: CalendarViewProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getJobsForDate = (day: number): Job[] => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return jobs.filter(job => job.dateApplied === dateStr);
  };

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="p-2 min-h-[100px]" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayJobs = getJobsForDate(day);
    const isToday =
      new Date().toDateString() === new Date(year, month, day).toDateString();

    days.push(
      <div
        key={day}
        className={`p-2 min-h-[100px] border border-border/50 rounded-lg ${
          isToday ? 'bg-primary/10 border-primary/30' : 'bg-card/50'
        }`}
      >
        <span
          className={`text-sm font-mono ${
            isToday ? 'text-primary font-bold' : 'text-muted-foreground'
          }`}
        >
          {day}
        </span>
        <div className="mt-1 space-y-1">
          {dayJobs.slice(0, 3).map(job => (
            <button
              key={job.id}
              onClick={() => onJobClick(job)}
              className={`w-full text-left px-2 py-1 text-xs rounded border-l-2 truncate hover:opacity-80 transition-opacity ${statusColors[job.status]}`}
            >
              {job.company}
            </button>
          ))}
          {dayJobs.length > 3 && (
            <span className="text-xs text-muted-foreground">
              +{dayJobs.length - 3} more
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-mono font-semibold text-foreground">
          Application Calendar
        </h3>
        <div className="flex items-center gap-4">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-secondary rounded-md transition-colors"
          >
            <ChevronLeft size={20} className="text-muted-foreground" />
          </button>
          <span className="font-mono text-foreground min-w-[160px] text-center">
            {monthName}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-secondary rounded-md transition-colors"
          >
            <ChevronRight size={20} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div
            key={day}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">{days}</div>

      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
        <span className="text-sm text-muted-foreground">Legend:</span>
        {(['Applied', 'Interview', 'Offer', 'Rejected'] as JobStatus[]).map(status => (
          <div key={status} className="flex items-center gap-1">
            <div className={`w-3 h-3 rounded border-l-2 ${statusColors[status]}`} />
            <span className="text-xs text-muted-foreground">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
