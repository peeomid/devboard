use serde::{Deserialize, Deserializer, Serialize};

fn deserialize_nullable_vec<'de, D>(deserializer: D) -> Result<Vec<String>, D::Error>
where
    D: Deserializer<'de>,
{
    let opt: Option<Vec<String>> = Option::deserialize(deserializer)?;
    Ok(opt.unwrap_or_default())
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Commit {
    pub hash: String,
    pub date: String,
    pub author: String,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ReferenceFiles {
    pub root: Option<Vec<String>>,
    pub ai: Option<Vec<String>>,
    pub cursor: Option<Vec<String>>,
    pub docs: Option<Vec<String>>,
    pub tasks: Option<Vec<String>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Project {
    pub name: String,
    pub path: String,
    pub description: Option<String>,
    pub claude_description: Option<String>,
    #[serde(default, deserialize_with = "deserialize_nullable_vec")]
    pub tech_stack: Vec<String>,
    pub inferred_type: String,
    pub status: String,
    pub is_fork: bool,
    pub git_remote: Option<String>,
    pub last_commit_date: Option<String>,
    pub last_commit_message: Option<String>,
    pub last_commit_author: Option<String>,
    pub recent_commits: Option<Vec<Commit>>,
    pub commit_count_8m: u32,
    #[serde(default, deserialize_with = "deserialize_nullable_vec")]
    pub contributors: Vec<String>,
    pub reference_files: Option<ReferenceFiles>,
    pub todo_open: u32,
    pub todo_closed: u32,
    #[serde(default, deserialize_with = "deserialize_nullable_vec")]
    pub deployment: Vec<String>,
    pub plans_count: u32,
    pub ai_docs_count: u32,
    pub scanned_at: String,
}
