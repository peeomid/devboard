mod commands;
mod models;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            commands::projects::load_projects,
            commands::projects::get_project,
            commands::actions::open_in_editor,
            commands::actions::open_in_terminal,
            commands::actions::open_in_github,
            commands::scan::trigger_scan,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
