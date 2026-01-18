import { useState } from 'react';
import { Job, JobStatus } from '@/types/job';
import { StatusBadge } from './StatusBadge';
import { MapPin, Calendar, DollarSign, GripVertical } from 'lucide-react';

interface KanbanViewProps {
  jobs: Job[];
  onUpdateJob: (id: string, formData: Partial<Job>) => void;
  onEdit: (job: Job) => void;
  onDelete: (id: string) => void;
}

const statuses: JobStatus[] = ['Applied', 'Interview', 'Offer', 'Rejected'];

const statusColors: Record<JobStatus, string> = {
  Applied: 'border-status-applied/50 bg-status-applied/5',
  Interview: 'border-status-interview/50 bg-status-interview/5',
  Offer: 'border-status-offer/50 bg-status-offer/5',
  Rejected: 'border-status-rejected/50 bg-status-rejected/5',
};

const statusHeaderColors: Record<JobStatus, string> = {
  Applied: 'bg-status-applied/20 text-status-applied',
  Interview: 'bg-status-interview/20 text-status-interview',
  Offer: 'bg-status-offer/20 text-status-offer',
  Rejected: 'bg-status-rejected/20 text-status-rejected',
};

export const KanbanView = ({ jobs, onUpdateJob, onEdit, onDelete }: KanbanViewProps) => {
  const [draggedJob, setDraggedJob] = useState<Job | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<JobStatus | null>(null);

  const getJobsByStatus = (status: JobStatus) => {
    return jobs.filter(job => job.status === status);
  };

  const handleDragStart = (e: React.DragEvent, job: Job) => {
    setDraggedJob(job);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', job.id);
  };

  const handleDragEnd = () => {
    setDraggedJob(null);
    setDragOverStatus(null);
  };

  const handleDragOver = (e: React.DragEvent, status: JobStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverStatus(status);
  };

  const handleDragLeave = () => {
    setDragOverStatus(null);
  };

  const handleDrop = (e: React.DragEvent, newStatus: JobStatus) => {
    e.preventDefault();
    setDragOverStatus(null);
    
    if (draggedJob && draggedJob.status !== newStatus) {
      onUpdateJob(draggedJob.id, { ...draggedJob, status: newStatus });
    }
    setDraggedJob(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statuses.map(status => {
        const statusJobs = getJobsByStatus(status);
        const isOver = dragOverStatus === status;
        
        return (
          <div
            key={status}
            className={`rounded-lg border-2 transition-all duration-200 ${statusColors[status]} ${
              isOver ? 'ring-2 ring-primary scale-[1.02]' : ''
            }`}
            onDragOver={(e) => handleDragOver(e, status)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, status)}
          >
            {/* Column Header */}
            <div className={`px-4 py-3 rounded-t-md ${statusHeaderColors[status]}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold font-mono">{status}</h3>
                <span className="text-sm font-mono bg-background/50 px-2 py-0.5 rounded">
                  {statusJobs.length}
                </span>
              </div>
            </div>

            {/* Cards Container */}
            <div className="p-3 space-y-3 min-h-[200px]">
              {statusJobs.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm border-2 border-dashed border-muted rounded-lg">
                  Drop jobs here
                </div>
              ) : (
                statusJobs.map(job => (
                  <div
                    key={job.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, job)}
                    onDragEnd={handleDragEnd}
                    className={`bg-card border border-border rounded-lg p-3 cursor-grab active:cursor-grabbing transition-all duration-200 hover:border-primary/50 hover:shadow-lg group ${
                      draggedJob?.id === job.id ? 'opacity-50 scale-95' : ''
                    }`}
                  >
                    {/* Drag Handle */}
                    <div className="flex items-start gap-2">
                      <GripVertical className="w-4 h-4 text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground text-sm truncate">
                          {job.position}
                        </h4>
                        <p className="text-primary text-sm font-medium truncate">
                          {job.company}
                        </p>
                        
                        <div className="mt-2 space-y-1">
                          {job.location && (
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              <span className="truncate">{job.location}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(job.dateApplied).toLocaleDateString()}</span>
                          </div>
                          {job.salary && (
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <DollarSign className="w-3 h-3" />
                              <span className="truncate">{job.salary}</span>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => onEdit(job)}
                            className="text-xs px-2 py-1 bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => onDelete(job.id)}
                            className="text-xs px-2 py-1 bg-status-rejected/10 text-status-rejected rounded hover:bg-status-rejected/20 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
