import { formatDistanceToNow } from "date-fns";

export default function RelativeDate({ date }: { date: string | null }) {
  if (!date) return <span className="text-gray-400">—</span>;

  try {
    const d = new Date(date);
    return (
      <span title={d.toLocaleDateString()}>
        {formatDistanceToNow(d, { addSuffix: true })}
      </span>
    );
  } catch {
    return <span className="text-gray-400">—</span>;
  }
}
