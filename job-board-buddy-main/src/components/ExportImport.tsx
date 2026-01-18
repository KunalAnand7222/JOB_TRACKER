import { Job } from '@/types/job';
import { Download, Upload } from 'lucide-react';
import { useRef } from 'react';

interface ExportImportProps {
  jobs: Job[];
  onImport: (jobs: Job[]) => void;
}

export const ExportImport = ({ jobs, onImport }: ExportImportProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportAsJSON = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    downloadBlob(blob, 'job-applications.json');
  };

  const exportAsCSV = () => {
    const headers = ['Company', 'Position', 'Status', 'Date Applied', 'Location', 'Salary', 'Notes'];
    const rows = jobs.map(job => [
      escapeCSV(job.company),
      escapeCSV(job.position),
      job.status,
      job.dateApplied,
      escapeCSV(job.location),
      escapeCSV(job.salary || ''),
      escapeCSV(job.notes),
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    downloadBlob(blob, 'job-applications.csv');
  };

  const escapeCSV = (value: string): string => {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const importedJobs = JSON.parse(content) as Job[];
        
        // Validate imported data
        if (Array.isArray(importedJobs) && importedJobs.every(isValidJob)) {
          onImport(importedJobs);
          alert(`Successfully imported ${importedJobs.length} applications!`);
        } else {
          alert('Invalid file format. Please import a valid JSON file.');
        }
      } catch {
        alert('Error reading file. Please make sure it\'s a valid JSON file.');
      }
    };
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isValidJob = (job: unknown): job is Job => {
    if (typeof job !== 'object' || job === null) return false;
    const j = job as Record<string, unknown>;
    return (
      typeof j.id === 'string' &&
      typeof j.company === 'string' &&
      typeof j.position === 'string' &&
      ['Applied', 'Interview', 'Offer', 'Rejected'].includes(j.status as string) &&
      typeof j.dateApplied === 'string'
    );
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={exportAsJSON}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
      >
        <Download size={16} />
        JSON
      </button>
      <button
        onClick={exportAsCSV}
        className="flex items-center gap-2 px-3 py-2 text-sm bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
      >
        <Download size={16} />
        CSV
      </button>
      <label className="flex items-center gap-2 px-3 py-2 text-sm bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors cursor-pointer">
        <Upload size={16} />
        Import
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
      </label>
    </div>
  );
};
