export interface Commit {
  hash: string;
  date: string;
  author: string;
  message: string;
}

export interface ReferenceFiles {
  root: string[] | null;
  ai: string[] | null;
  cursor: string[] | null;
  docs: string[] | null;
  tasks: string[] | null;
}

export interface Project {
  name: string;
  path: string;
  description: string | null;
  claude_description: string | null;
  tech_stack: string[];
  inferred_type: string;
  status: string;
  is_fork: boolean;
  git_remote: string | null;
  last_commit_date: string | null;
  last_commit_message: string | null;
  last_commit_author: string | null;
  recent_commits: Commit[] | null;
  commit_count_8m: number;
  contributors: string[];
  reference_files: ReferenceFiles | null;
  todo_open: number;
  todo_closed: number;
  deployment: string[];
  plans_count: number;
  ai_docs_count: number;
  scanned_at: string;
}

export type ProjectStatus = "active" | "wip" | "recent" | "paused";
export type ProjectType =
  | "rails-app"
  | "node-app"
  | "python-app"
  | "go-app"
  | "rust-app"
  | "swift-app"
  | "docs"
  | "script"
  | "unknown";
