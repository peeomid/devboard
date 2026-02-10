mod commands;
mod models;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            commands::projects::load_projects,
            commands::projects::get_project,
            commands::actions::open_in_editor,
            commands::actions::open_in_terminal,
            commands::actions::open_in_github,
            commands::scan::trigger_scan,
            commands::settings::get_settings,
            commands::settings::add_folder,
            commands::settings::remove_folder,
            commands::settings::update_cutoff_days,
            commands::settings::update_app_settings,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
