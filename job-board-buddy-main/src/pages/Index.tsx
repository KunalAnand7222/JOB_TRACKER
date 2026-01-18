import { useState } from 'react';
import { useJobs } from '@/hooks/useJobs';
import { Job, JobFormData } from '@/types/job';
import { Dashboard } from '@/components/Dashboard';
import { FilterBar } from '@/components/FilterBar';
import { JobCard } from '@/components/JobCard';
import { JobForm } from '@/components/JobForm';
import { SortOptions } from '@/components/SortOptions';
import { CalendarView } from '@/components/CalendarView';
import { ExportImport } from '@/components/ExportImport';
import { StatisticsCharts } from '@/components/StatisticsCharts';
import { KanbanView } from '@/components/KanbanView';
import { Plus, Briefcase, LayoutGrid, Calendar, BarChart3, Columns3 } from 'lucide-react';

type ViewMode = 'grid' | 'calendar' | 'stats' | 'kanban';

const Index = () => {
  const {
    jobs,
    allJobs,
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
    totalJobs,
  } = useJobs();

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const handleAddJob = (formData: JobFormData) => {
    addJob(formData);
  };

  const handleUpdateJob = (formData: JobFormData) => {
    if (editingJob) {
      updateJob(editingJob.id, formData);
      setEditingJob(null);
    }
  };

  const handleEdit = (job: Job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteJob(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingJob(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl md:text-2xl font-mono font-bold text-foreground">
              Job<span className="text-primary">Tracker</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Grid View"
              >
                <LayoutGrid size={18} />
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'kanban'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Kanban Board"
              >
                <Columns3 size={18} />
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'calendar'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Calendar View"
              >
                <Calendar size={18} />
              </button>
              <button
                onClick={() => setViewMode('stats')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'stats'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Statistics"
              >
                <BarChart3 size={18} />
              </button>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all hover-glow font-medium"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Application</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Dashboard Stats */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-mono font-semibold text-muted-foreground">
              Overview
            </h2>
            <ExportImport jobs={allJobs} onImport={importJobs} />
          </div>
          <Dashboard totalJobs={totalJobs} statusCounts={statusCounts} />
        </section>

        {/* Conditional View Rendering */}
        {viewMode === 'stats' ? (
          <section>
            <h2 className="text-lg font-mono font-semibold text-muted-foreground mb-4">
              Analytics
            </h2>
            <StatisticsCharts jobs={allJobs} />
          </section>
        ) : viewMode === 'calendar' ? (
          <section>
            <CalendarView jobs={allJobs} onJobClick={handleEdit} />
          </section>
        ) : viewMode === 'kanban' ? (
          <section>
            <h2 className="text-lg font-mono font-semibold text-muted-foreground mb-4">
              Kanban Board
            </h2>
            <KanbanView
              jobs={allJobs}
              onUpdateJob={updateJob}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>
        ) : (
          <>
            {/* Filter Bar */}
            <section className="space-y-4">
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filterStatus={filterStatus}
                onFilterChange={setFilterStatus}
              />
              <div className="flex items-center justify-between">
                <SortOptions
                  sortField={sortField}
                  sortOrder={sortOrder}
                  onSortChange={handleSortChange}
                />
              </div>
            </section>

            {/* Job List */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-mono font-semibold text-muted-foreground">
                  Applications
                </h2>
                <span className="text-sm text-muted-foreground">
                  {jobs.length} {jobs.length === 1 ? 'result' : 'results'}
                </span>
              </div>

              {jobs.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {jobs.map(job => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No applications found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery || filterStatus !== 'All'
                      ? 'Try adjusting your filters'
                      : 'Start tracking your job applications'}
                  </p>
                  {!searchQuery && filterStatus === 'All' && (
                    <button
                      onClick={() => setShowForm(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all"
                    >
                      <Plus size={18} />
                      Add your first application
                    </button>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Job Form Modal */}
      {showForm && (
        <JobForm
          onSubmit={editingJob ? handleUpdateJob : handleAddJob}
          onClose={handleCloseForm}
          initialData={editingJob}
        />
      )}
    </div>
  );
};

export default Index;
