import { useState, useEffect, useMemo } from 'react';
import { Job, JobFormData, JobStatus } from '@/types/job';
import { SortField, SortOrder } from '@/components/SortOptions';

const STORAGE_KEY = 'job-applications';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getInitialJobs = (): Job[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Sample data for demo
  const sampleJobs: Job[] = [
    {
      id: generateId(),
      company: 'TechCorp',
      position: 'Senior Frontend Developer',
      status: 'Interview',
      dateApplied: '2024-01-15',
      notes: 'Had first round, awaiting technical interview',
      location: 'San Francisco, CA',
      salary: '$150,000 - $180,000',
    },
    {
      id: generateId(),
      company: 'StartupXYZ',
      position: 'Full Stack Engineer',
      status: 'Applied',
      dateApplied: '2024-01-18',
      notes: 'Applied via LinkedIn',
      location: 'Remote',
      salary: '$120,000 - $140,000',
    },
    {
      id: generateId(),
      company: 'BigTech Inc',
      position: 'React Developer',
      status: 'Offer',
      dateApplied: '2024-01-10',
      notes: 'Received offer! Negotiating salary',
      location: 'New York, NY',
      salary: '$160,000',
    },
    {
      id: generateId(),
      company: 'DataFlow',
      position: 'Frontend Engineer',
      status: 'Rejected',
      dateApplied: '2024-01-05',
      notes: 'Not enough backend experience',
      location: 'Austin, TX',
    },
  ];
  
  return sampleJobs;
};

const statusOrder: Record<JobStatus, number> = {
  Interview: 0,
  Applied: 1,
  Offer: 2,
  Rejected: 3,
};

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>(getInitialJobs);
  const [filterStatus, setFilterStatus] = useState<JobStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('dateApplied');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (formData: JobFormData): void => {
    const newJob: Job = {
      ...formData,
      id: generateId(),
    };
    setJobs(prev => [newJob, ...prev]);
  };

  const updateJob = (id: string, formData: JobFormData): void => {
    setJobs(prev =>
      prev.map(job => (job.id === id ? { ...job, ...formData } : job))
    );
  };

  const deleteJob = (id: string): void => {
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  const importJobs = (importedJobs: Job[]): void => {
    setJobs(importedJobs);
  };

  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const filteredAndSortedJobs = useMemo(() => {
    let result = jobs.filter(job => {
      const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
      const matchesSearch =
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.position.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sortField) {
        case 'dateApplied':
          comparison = new Date(a.dateApplied).getTime() - new Date(b.dateApplied).getTime();
          break;
        case 'company':
          comparison = a.company.localeCompare(b.company);
          break;
        case 'status':
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [jobs, filterStatus, searchQuery, sortField, sortOrder]);

  const statusCounts = jobs.reduce(
    (acc, job) => {
      acc[job.status] = (acc[job.status] || 0) + 1;
      return acc;
    },
    {} as Record<JobStatus, number>
  );

  return {
    jobs: filteredAndSortedJobs,
    allJobs: jobs,
    addJob,
    updateJob,
    deleteJob,
    importJobs,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
    sortField,
    sortOrder,
    handleSortChange,
    statusCounts,
    totalJobs: jobs.length,
  };
};
