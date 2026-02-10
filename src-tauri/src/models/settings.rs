use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

// ~/.prj/config.json — shared with prj CLI
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PrjConfig {
    pub folders: Vec<String>,
    pub cutoff_days: u32,
}

// ~/.devboard/settings.json — devboard-specific
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppSettings {
    pub editor: String,
    pub terminal: String,
}

impl Default for AppSettings {
    fn default() -> Self {
        Self {
            editor: "zed".to_string(),
            terminal: "Warp".to_string(),
        }
    }
}

fn prj_config_path() -> PathBuf {
    dirs::home_dir()
        .expect("Could not find home directory")
        .join(".prj")
        .join("config.json")
}

fn app_settings_path() -> PathBuf {
    dirs::home_dir()
        .expect("Could not find home directory")
        .join(".devboard")
        .join("settings.json")
}

pub fn load_prj_config() -> Result<PrjConfig, String> {
    let path = prj_config_path();
    let data = fs::read_to_string(&path)
        .map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    serde_json::from_str(&data).map_err(|e| format!("Failed to parse prj config: {}", e))
}

pub fn save_prj_config(config: &PrjConfig) -> Result<(), String> {
    let path = prj_config_path();
    let data = serde_json::to_string_pretty(config)
        .map_err(|e| format!("Failed to serialize prj config: {}", e))?;
    fs::write(&path, data).map_err(|e| format!("Failed to write {}: {}", path.display(), e))
}

pub fn load_app_settings() -> AppSettings {
    let path = app_settings_path();
    match fs::read_to_string(&path) {
        Ok(data) => serde_json::from_str(&data).unwrap_or_default(),
        Err(_) => AppSettings::default(),
    }
}

pub fn save_app_settings(settings: &AppSettings) -> Result<(), String> {
    let path = app_settings_path();
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create dir: {}", e))?;
    }
    let data = serde_json::to_string_pretty(settings)
        .map_err(|e| format!("Failed to serialize settings: {}", e))?;
    fs::write(&path, data).map_err(|e| format!("Failed to write {}: {}", path.display(), e))
}
