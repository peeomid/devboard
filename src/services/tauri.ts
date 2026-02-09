import { invoke } from "@tauri-apps/api/core";
import type { Project } from "../types/project";

export async function loadProjects(): Promise<Project[]> {
  return invoke<Project[]>("load_projects");
}

export async function getProject(path: string): Promise<Project> {
  return invoke<Project>("get_project", { path });
}

export async function triggerScan(): Promise<string> {
  return invoke<string>("trigger_scan");
}

export async function openInEditor(path: string): Promise<void> {
  return invoke("open_in_editor", { path });
}

export async function openInTerminal(path: string): Promise<void> {
  return invoke("open_in_terminal", { path });
}

export async function openInGithub(remote: string): Promise<void> {
  return invoke("open_in_github", { remote });
}
