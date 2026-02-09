import type { Filters } from "../../hooks/useSearch";

interface FilterPillsProps {
  activeFilters: { key: keyof Filters; label: string }[];
  onClear: (key: keyof Filters) => void;
  onClearAll: () => void;
}

export default function FilterPills({ activeFilters, onClear, onClearAll }: FilterPillsProps) {
  if (activeFilters.length === 0) return null;

  return (
    <div className="flex items-center gap-2 px-6 pb-3">
      {activeFilters.map((f) => (
        <button
          key={f.key}
          onClick={() => onClear(f.key)}
          className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:hover:bg-blue-900/60"
        >
          {f.label}
          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      ))}
      <button
        onClick={onClearAll}
        className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      >
        Clear all
      </button>
    </div>
  );
}
