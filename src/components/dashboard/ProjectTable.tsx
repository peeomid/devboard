import type { Project } from "../../types/project";
import ProjectTableRow from "./ProjectTableRow";
import EmptyState from "../shared/EmptyState";

interface ProjectTableProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export default function ProjectTable({ projects, onSelect }: ProjectTableProps) {
  if (projects.length === 0) {
    return <EmptyState title="No projects found" description="Try adjusting your filters" />;
  }

  return (
    <div className="overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-400">
            <th className="px-6 py-2">Name</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Type</th>
            <th className="px-4 py-2">Last Activity</th>
            <th className="px-4 py-2">Commits</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <ProjectTableRow key={p.path} project={p} onClick={() => onSelect(p)} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
