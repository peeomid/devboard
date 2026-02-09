use crate::models::Project;
use std::fs;

fn projects_path() -> std::path::PathBuf {
    let home = dirs::home_dir().expect("Could not find home directory");
    home.join(".prj").join("projects.json")
}

#[tauri::command]
pub fn load_projects() -> Result<Vec<Project>, String> {
    let path = projects_path();
    let data = fs::read_to_string(&path)
        .map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    let projects: Vec<Project> =
        serde_json::from_str(&data).map_err(|e| format!("Failed to parse JSON: {}", e))?;
    Ok(projects)
}

#[tauri::command]
pub fn get_project(path: String) -> Result<Project, String> {
    let projects = load_projects()?;
    projects
        .into_iter()
        .find(|p| p.path == path)
        .ok_or_else(|| format!("Project not found: {}", path))
}
