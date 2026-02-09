import type { Project } from "../../types/project";
import StatusBadge from "../shared/StatusBadge";
import RelativeDate from "../shared/RelativeDate";
import Badge from "../shared/Badge";

const typeColor: Record<string, "red" | "green" | "blue" | "cyan" | "purple" | "yellow" | "gray"> = {
  "rails-app": "red",
  "node-app": "green",
  "python-app": "blue",
  "go-app": "cyan",
  "rust-app": "red",
  "swift-app": "amber" as "red",
  docs: "purple",
  script: "yellow",
  unknown: "gray",
};

interface ProjectTableRowProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectTableRow({ project, onClick }: ProjectTableRowProps) {
  return (
    <tr
      onClick={onClick}
      className="cursor-pointer border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
    >
      <td className="px-6 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {project.name}
          </span>
          {project.description && (
            <span className="truncate text-xs text-gray-500 dark:text-gray-400" style={{ maxWidth: 300 }}>
              {project.description}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={project.status} />
      </td>
      <td className="px-4 py-3">
        <Badge color={typeColor[project.inferred_type] || "gray"}>
          {project.inferred_type}
        </Badge>
      </td>
      <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400">
        <RelativeDate date={project.last_commit_date} />
      </td>
      <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400">
        {project.commit_count_8m}
      </td>
    </tr>
  );
}
