import Badge from "../shared/Badge";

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
  docker: "🐳",
  tailwind: "🎨",
};

export default function TechStackBadges({ techs }: { techs: string[] }) {
  if (techs.length === 0) return null;

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Tech Stack
      </h3>
      <div className="flex flex-wrap gap-2">
        {techs.map((t) => (
          <Badge key={t} color="blue">
            {techEmoji[t] ? `${techEmoji[t]} ` : ""}{t}
          </Badge>
        ))}
      </div>
    </div>
  );
}
