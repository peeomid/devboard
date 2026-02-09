import Badge from "../shared/Badge";

export default function DeploymentBadges({ deployment }: { deployment: string[] }) {
  if (deployment.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Deployment
      </h3>
      <div className="flex flex-wrap gap-2">
        {deployment.map((d) => (
          <Badge key={d} color="purple">
            {d}
          </Badge>
        ))}
      </div>
    </div>
  );
}
