import type { Project } from "../../types/project";

interface StatsBarProps {
  projects: Project[];
}

export default function StatsBar({ projects }: StatsBarProps) {
  const total = projects.length;
  const active = projects.filter((p) => p.status === "active").length;
  const wip = projects.filter((p) => p.status === "wip").length;
  const recent = projects.filter((p) => p.status === "recent").length;
  const paused = projects.filter((p) => p.status === "paused").length;

  const stats = [
    { label: "projects", value: total, color: "text-gray-900 dark:text-gray-100" },
    { label: "active", value: active, color: "text-green-700 dark:text-green-400" },
    { label: "wip", value: wip, color: "text-amber-700 dark:text-amber-400" },
    { label: "recent", value: recent, color: "text-blue-700 dark:text-blue-400" },
    { label: "paused", value: paused, color: "text-gray-500 dark:text-gray-400" },
  ];

  return (
    <div className="flex items-center gap-6 border-b border-gray-200 bg-white px-6 py-3 dark:border-gray-800 dark:bg-gray-900">
      {stats.map((s) => (
        <div key={s.label} className="flex items-baseline gap-1.5">
          <span className={`text-lg font-bold ${s.color}`}>{s.value}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
