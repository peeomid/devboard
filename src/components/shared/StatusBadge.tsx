import Badge from "./Badge";

const statusColor: Record<string, "green" | "amber" | "blue" | "gray"> = {
  active: "green",
  wip: "amber",
  recent: "blue",
  paused: "gray",
};

export default function StatusBadge({ status }: { status: string }) {
  return <Badge color={statusColor[status] || "gray"}>{status}</Badge>;
}
