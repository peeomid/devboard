import type { Project } from "../../types/project";
import { openInEditor, openInTerminal, openInGithub } from "../../services/tauri";

interface DetailSidebarProps {
  project: Project;
  onCopyPath: () => void;
}

function ActionButton({
  label,
  onClick,
  icon,
}: {
  label: string;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    >
      {icon}
      {label}
    </button>
  );
}

export default function DetailSidebar({ project, onCopyPath }: DetailSidebarProps) {
  return (
    <div className="flex w-64 shrink-0 flex-col gap-6 border-r border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
      {/* Quick Actions */}
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Quick Actions
        </h3>
        <div className="space-y-1">
          <ActionButton
            label="Open in Zed"
            onClick={() => openInEditor(project.path)}
            icon={
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            }
          />
          <ActionButton
            label="Open Terminal"
            onClick={() => openInTerminal(project.path)}
            icon={
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
          />
          {project.git_remote && (
            <ActionButton
              label="Open GitHub"
              onClick={() => openInGithub(project.git_remote!)}
              icon={
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              }
            />
          )}
          <ActionButton
            label="Copy Path"
            onClick={onCopyPath}
            icon={
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            }
          />
        </div>
      </div>

      {/* Project Info */}
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Info
        </h3>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-xs text-gray-500 dark:text-gray-400">Path</dt>
            <dd className="truncate text-gray-900 dark:text-gray-100" title={project.path}>
              {project.path.replace(/^\/Users\/[^/]+/, "~")}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500 dark:text-gray-400">Type</dt>
            <dd className="text-gray-900 dark:text-gray-100">{project.inferred_type}</dd>
          </div>
          <div>
            <dt className="text-xs text-gray-500 dark:text-gray-400">Commits (8mo)</dt>
            <dd className="text-gray-900 dark:text-gray-100">{project.commit_count_8m}</dd>
          </div>
          {(project.todo_open > 0 || project.todo_closed > 0) && (
            <div>
              <dt className="text-xs text-gray-500 dark:text-gray-400">TODOs</dt>
              <dd className="text-gray-900 dark:text-gray-100">
                {project.todo_open} open / {project.todo_closed} closed
              </dd>
            </div>
          )}
          {project.is_fork && (
            <div>
              <dt className="text-xs text-gray-500 dark:text-gray-400">Origin</dt>
              <dd className="text-gray-900 dark:text-gray-100">Fork</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
