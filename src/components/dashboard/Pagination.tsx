import clsx from "clsx";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    }
  }

  // Add ellipsis markers
  const display: (number | "...")[] = [];
  let last = 0;
  for (const p of pages) {
    if (p - last > 1) display.push("...");
    display.push(p);
    last = p;
  }

  return (
    <div className="flex items-center justify-center gap-1 border-t border-gray-200 px-6 py-3 dark:border-gray-800">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="rounded px-2 py-1 text-sm text-gray-500 hover:text-gray-900 disabled:opacity-30 dark:text-gray-400 dark:hover:text-gray-100"
      >
        &lt;
      </button>
      {display.map((item, i) =>
        item === "..." ? (
          <span key={`e${i}`} className="px-2 text-sm text-gray-400">
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={clsx(
              "rounded px-2.5 py-1 text-sm font-medium",
              item === page
                ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100",
            )}
          >
            {item}
          </button>
        ),
      )}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="rounded px-2 py-1 text-sm text-gray-500 hover:text-gray-900 disabled:opacity-30 dark:text-gray-400 dark:hover:text-gray-100"
      >
        &gt;
      </button>
    </div>
  );
}
