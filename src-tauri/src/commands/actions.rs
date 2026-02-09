use tauri_plugin_opener::OpenerExt;

#[tauri::command]
pub fn open_in_editor(path: String) -> Result<(), String> {
    std::process::Command::new("zed")
        .arg(&path)
        .spawn()
        .map_err(|e| format!("Failed to open Zed: {}", e))?;
    Ok(())
}

#[tauri::command]
pub fn open_in_terminal(path: String) -> Result<(), String> {
    std::process::Command::new("open")
        .args(["-a", "Warp", &path])
        .spawn()
        .map_err(|e| format!("Failed to open Warp: {}", e))?;
    Ok(())
}

#[tauri::command]
pub fn open_in_github(app: tauri::AppHandle, remote: String) -> Result<(), String> {
    // Convert git@github.com:user/repo.git to https://github.com/user/repo
    let url = if remote.starts_with("git@github.com:") {
        remote
            .replace("git@github.com:", "https://github.com/")
            .trim_end_matches(".git")
            .to_string()
    } else if remote.starts_with("https://") {
        remote.trim_end_matches(".git").to_string()
    } else {
        return Err(format!("Unsupported remote format: {}", remote));
    };

    app.opener()
        .open_url(&url, None::<&str>)
        .map_err(|e| format!("Failed to open URL: {}", e))?;
    Ok(())
}
