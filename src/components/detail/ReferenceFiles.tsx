import { useState } from "react";
import type { ReferenceFiles as ReferenceFilesType } from "../../types/project";
import clsx from "clsx";

const categoryLabels: Record<string, string> = {
  root: "Root",
  ai: "AI",
  cursor: "Cursor",
  docs: "Docs",
  tasks: "Tasks",
};

export default function ReferenceFiles({ files }: { files: ReferenceFilesType | null }) {
  const [open, setOpen] = useState<string | null>("root");

  if (!files) return null;

  const categories = Object.entries(files).filter(
    ([, v]) => v && v.length > 0,
  ) as [string, string[]][];

  if (categories.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Reference Files
      </h3>
      <div className="space-y-1">
        {categories.map(([key, list]) => (
          <div key={key}>
            <button
              onClick={() => setOpen(open === key ? null : key)}
              className="flex w-full items-center gap-2 rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <svg
                className={clsx("h-3 w-3 transition-transform", open === key && "rotate-90")}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="font-medium">{categoryLabels[key] || key}</span>
              <span className="text-xs text-gray-400">({list.length})</span>
            </button>
            {open === key && (
              <div className="ml-7 space-y-0.5">
                {list.map((f) => (
                  <div key={f} className="text-xs text-gray-600 dark:text-gray-400">
                    {f}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
