export default function ContributorList({ contributors }: { contributors: string[] }) {
  if (contributors.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Contributors
      </h3>
      <div className="flex flex-wrap gap-2">
        {contributors.map((c) => (
          <span
            key={c}
            className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
