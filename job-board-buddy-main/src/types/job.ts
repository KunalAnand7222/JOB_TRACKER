export type JobStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Job {
  id: string;
  company: string;
  position: string;
  status: JobStatus;
  dateApplied: string;
  notes: string;
  location: string;
  salary?: string;
}

export interface JobFormData {
  company: string;
  position: string;
  status: JobStatus;
  dateApplied: string;
  notes: string;
  location: string;
  salary: string;
}
