import type { Project } from "../../types/project";
import QuickResumeCard from "./QuickResumeCard";

interface QuickResumeGridProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export default function QuickResumeGrid({ projects, onSelect }: QuickResumeGridProps) {
  // Take the 12 most recently active projects (sorted by last commit date)
  const recent = [...projects]
    .filter((p) => p.status === "active" || p.status === "wip")
    .sort((a, b) => {
      const da = a.last_commit_date ? new Date(a.last_commit_date).getTime() : 0;
      const db = b.last_commit_date ? new Date(b.last_commit_date).getTime() : 0;
      return db - da;
    })
    .slice(0, 6);

  if (recent.length === 0) return null;

  return (
    <div className="border-b border-gray-200 bg-white px-6 py-5 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Quick Resume
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {recent.map((p) => (
          <QuickResumeCard key={p.path} project={p} onClick={() => onSelect(p)} />
        ))}
      </div>
    </div>
  );
}
