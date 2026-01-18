import { ArrowUpDown } from 'lucide-react';

export type SortField = 'dateApplied' | 'company' | 'status';
export type SortOrder = 'asc' | 'desc';

interface SortOptionsProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField) => void;
}

const sortOptions: { field: SortField; label: string }[] = [
  { field: 'dateApplied', label: 'Date' },
  { field: 'company', label: 'Company' },
  { field: 'status', label: 'Status' },
];

export const SortOptions = ({ sortField, sortOrder, onSortChange }: SortOptionsProps) => {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown size={16} className="text-muted-foreground" />
      <span className="text-sm text-muted-foreground">Sort:</span>
      {sortOptions.map(({ field, label }) => (
        <button
          key={field}
          onClick={() => onSortChange(field)}
          className={`px-3 py-1.5 text-sm rounded-md transition-all flex items-center gap-1 ${
            sortField === field
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {label}
          {sortField === field && (
            <span className="text-xs">{sortOrder === 'asc' ? '↑' : '↓'}</span>
          )}
        </button>
      ))}
    </div>
  );
};
