import { invoke } from "@tauri-apps/api/core";
import type { Project } from "../types/project";
import type { Settings } from "../types/settings";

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

// Settings
export async function getSettings(): Promise<Settings> {
  return invoke<Settings>("get_settings");
}

export async function addFolder(path: string): Promise<Settings> {
  return invoke<Settings>("add_folder", { path });
}

export async function removeFolder(path: string): Promise<Settings> {
  return invoke<Settings>("remove_folder", { path });
}

export async function updateCutoffDays(days: number): Promise<Settings> {
  return invoke<Settings>("update_cutoff_days", { days });
}

export async function updateAppSettings(editor: string, terminal: string): Promise<Settings> {
  return invoke<Settings>("update_app_settings", { editor, terminal });
}
