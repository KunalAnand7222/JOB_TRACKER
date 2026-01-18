import { Job } from '@/types/job';
import { StatusBadge } from './StatusBadge';
import { Briefcase, MapPin, Calendar, DollarSign, Pencil, Trash2 } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onEdit: (job: Job) => void;
  onDelete: (id: string) => void;
}

export const JobCard = ({ job, onEdit, onDelete }: JobCardProps) => {
  return (
    <div className="glass-card p-6 hover-glow animate-fade-in group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1 font-mono">
            {job.position}
          </h3>
          <p className="text-primary flex items-center gap-2">
            <Briefcase size={16} />
            {job.company}
          </p>
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="space-y-2 text-sm text-muted-foreground mb-4">
        <p className="flex items-center gap-2">
          <MapPin size={14} />
          {job.location}
        </p>
        <p className="flex items-center gap-2">
          <Calendar size={14} />
          {new Date(job.dateApplied).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </p>
        {job.salary && (
          <p className="flex items-center gap-2">
            <DollarSign size={14} />
            {job.salary}
          </p>
        )}
      </div>

      {job.notes && (
        <p className="text-sm text-secondary-foreground bg-secondary/50 p-3 rounded-md mb-4">
          {job.notes}
        </p>
      )}

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(job)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md transition-colors"
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-md transition-colors"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
};
