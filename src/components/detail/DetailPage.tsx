import type { Project } from "../../types/project";
import StatusBadge from "../shared/StatusBadge";
import DetailSidebar from "./DetailSidebar";
import DetailMain from "./DetailMain";

interface DetailPageProps {
  project: Project;
  onBack: () => void;
  onCopyPath: () => void;
}

export default function DetailPage({ project, onBack, onCopyPath }: DetailPageProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-6 py-3 dark:border-gray-800 dark:bg-gray-900">
        <button
          onClick={onBack}
          className="rounded-lg p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{project.name}</h2>
        <StatusBadge status={project.status} />
      </div>
      {/* Content */}
      <div className="flex min-h-0 flex-1">
        <DetailSidebar project={project} onCopyPath={onCopyPath} />
        <DetailMain project={project} />
      </div>
    </div>
  );
}
