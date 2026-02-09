use std::process::Command;

#[tauri::command]
pub async fn trigger_scan() -> Result<String, String> {
    let output = Command::new("prj")
        .arg("scan")
        .output()
        .map_err(|e| format!("Failed to run prj scan: {}", e))?;

    if output.status.success() {
        let stdout = String::from_utf8_lossy(&output.stdout).to_string();
        Ok(stdout)
    } else {
        let stderr = String::from_utf8_lossy(&output.stderr).to_string();
        Err(format!("prj scan failed: {}", stderr))
    }
}
