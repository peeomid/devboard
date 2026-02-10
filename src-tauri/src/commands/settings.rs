use crate::models::settings::{
    load_app_settings, load_prj_config, save_app_settings, save_prj_config, AppSettings,
};
use serde::Serialize;
use std::path::Path;

#[derive(Debug, Clone, Serialize)]
pub struct AllSettings {
    pub folders: Vec<String>,
    pub cutoff_days: u32,
    pub editor: String,
    pub terminal: String,
}

#[tauri::command]
pub fn get_settings() -> Result<AllSettings, String> {
    let prj = load_prj_config()?;
    let app = load_app_settings();
    Ok(AllSettings {
        folders: prj.folders,
        cutoff_days: prj.cutoff_days,
        editor: app.editor,
        terminal: app.terminal,
    })
}

#[tauri::command]
pub fn add_folder(path: String) -> Result<AllSettings, String> {
    // Expand ~ to home dir
    let expanded = if path.starts_with('~') {
        let home = dirs::home_dir().ok_or("Could not find home directory")?;
        home.join(path.trim_start_matches("~/")).to_string_lossy().to_string()
    } else {
        path.clone()
    };

    // Validate the folder exists
    if !Path::new(&expanded).is_dir() {
        return Err(format!("Folder does not exist: {}", expanded));
    }

    let mut config = load_prj_config()?;

    // Check for duplicates
    if config.folders.contains(&expanded) {
        return Err(format!("Folder already tracked: {}", expanded));
    }

    config.folders.push(expanded);
    save_prj_config(&config)?;

    let app = load_app_settings();
    Ok(AllSettings {
        folders: config.folders,
        cutoff_days: config.cutoff_days,
        editor: app.editor,
        terminal: app.terminal,
    })
}

#[tauri::command]
pub fn remove_folder(path: String) -> Result<AllSettings, String> {
    let mut config = load_prj_config()?;

    let original_len = config.folders.len();
    config.folders.retain(|f| f != &path);

    if config.folders.len() == original_len {
        return Err(format!("Folder not tracked: {}", path));
    }

    save_prj_config(&config)?;

    let app = load_app_settings();
    Ok(AllSettings {
        folders: config.folders,
        cutoff_days: config.cutoff_days,
        editor: app.editor,
        terminal: app.terminal,
    })
}

#[tauri::command]
pub fn update_cutoff_days(days: u32) -> Result<AllSettings, String> {
    let mut config = load_prj_config()?;
    config.cutoff_days = days;
    save_prj_config(&config)?;

    let app = load_app_settings();
    Ok(AllSettings {
        folders: config.folders,
        cutoff_days: config.cutoff_days,
        editor: app.editor,
        terminal: app.terminal,
    })
}

#[tauri::command]
pub fn update_app_settings(editor: String, terminal: String) -> Result<AllSettings, String> {
    let settings = AppSettings {
        editor: editor.clone(),
        terminal: terminal.clone(),
    };
    save_app_settings(&settings)?;

    let config = load_prj_config()?;
    Ok(AllSettings {
        folders: config.folders,
        cutoff_days: config.cutoff_days,
        editor,
        terminal,
    })
}
