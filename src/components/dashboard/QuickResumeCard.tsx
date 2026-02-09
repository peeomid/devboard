import type { Project } from "../../types/project";
import StatusBadge from "../shared/StatusBadge";
import RelativeDate from "../shared/RelativeDate";

const techEmoji: Record<string, string> = {
  ruby: "💎",
  rails: "🛤️",
  node: "🟢",
  react: "⚛️",
  next: "▲",
  python: "🐍",
  go: "🐹",
  vue: "🖖",
  rust: "🦀",
  swift: "🐦",
  typescript: "📘",
  javascript: "📒",
};

interface QuickResumeCardProps {
  project: Project;
  onClick: () => void;
}

export default function QuickResumeCard({ project, onClick }: QuickResumeCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-gray-300 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>
      {project.last_commit_message && (
        <p className="truncate text-xs text-gray-500 dark:text-gray-400">
          {project.last_commit_message}
        </p>
      )}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {project.tech_stack.slice(0, 4).map((t) => (
            <span key={t} className="text-xs" title={t}>
              {techEmoji[t] || "📦"}
            </span>
          ))}
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500">
          <RelativeDate date={project.last_commit_date} />
        </span>
      </div>
    </button>
  );
}
