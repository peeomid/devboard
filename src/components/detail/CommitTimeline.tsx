import type { Commit } from "../../types/project";
import RelativeDate from "../shared/RelativeDate";

export default function CommitTimeline({ commits }: { commits: Commit[] | null }) {
  if (!commits || commits.length === 0) return null;

  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Recent Commits
      </h3>
      <div className="space-y-2">
        {commits.slice(0, 10).map((c) => (
          <div key={c.hash} className="flex items-start gap-3">
            <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-gray-900 dark:text-gray-100">{c.message}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {c.author} &middot; <RelativeDate date={c.date} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
