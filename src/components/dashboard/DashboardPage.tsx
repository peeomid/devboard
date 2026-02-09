import type { Project } from "../../types/project";
import { useSearch } from "../../hooks/useSearch";
import StatsBar from "./StatsBar";
import QuickResumeGrid from "./QuickResumeGrid";
import FilterBar from "./FilterBar";
import FilterPills from "./FilterPills";
import ProjectTable from "./ProjectTable";
import Pagination from "./Pagination";

interface DashboardPageProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export default function DashboardPage({ projects, onSelect }: DashboardPageProps) {
  const {
    filters,
    setSearch,
    setFilter,
    clearFilter,
    clearAll,
    paginated,
    page,
    setPage,
    totalPages,
    options,
    activeFilters,
  } = useSearch(projects);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <StatsBar projects={projects} />
      <div className="flex-1 overflow-auto">
        <QuickResumeGrid projects={projects} onSelect={onSelect} />
        <FilterBar filters={filters} onSearch={setSearch} onFilter={setFilter} options={options} />
        <FilterPills activeFilters={activeFilters} onClear={clearFilter} onClearAll={clearAll} />
        <ProjectTable projects={paginated} onSelect={onSelect} />
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
