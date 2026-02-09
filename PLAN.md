# Devboard — Tauri macOS App for Project Dashboard

## Context

`prj` CLI is done and published. It scans local git repos and stores metadata in `~/.prj/projects.json`. Now we need a visual companion — a macOS desktop app that reads that JSON and shows a dashboard similar to [your-project-dashboard](https://github.com/aviflombaum/your-project-dashboard).

**Stack:** Tauri v2 + React + TypeScript + Vite + Tailwind CSS 4
**Location:** `/Users/luannguyenthanh/Development/Osimify/devboard`

## Architecture

```
prj CLI (Go)  →  writes ~/.prj/projects.json
                          ↓
Devboard (Tauri)  →  Rust reads JSON file
                          ↓
                  React renders dashboard
```

No database. Rust reads JSON on every request. All filtering/sorting in frontend JS (fast for <200 projects). Stateless Rust backend.

## Build Order

### Phase 1 — Scaffold (get a window)
1. Scaffold Tauri v2 + React + TS + Vite
2. Add Tailwind CSS 4
3. Configure tauri.conf.json — overlay titlebar, 1100x720, dark mode
4. Verify npm run tauri dev opens a window

### Phase 2 — Rust backend
5. models/project.rs — Rust structs matching projects.json
6. commands/projects.rs — load_projects + get_project
7. Register commands in lib.rs
8. Test: frontend logs project count

### Phase 3 — Types + service layer
9. types/project.ts — TS types
10. services/tauri.ts — invoke wrappers
11. hooks/useProjects.ts — fetch on mount

### Phase 4 — Dashboard page
12. AppShell + Titlebar
13. StatsBar — counts by status
14. QuickResumeGrid + QuickResumeCard — 12 cards
15. ProjectTable + ProjectTableRow — full list
16. Pagination

### Phase 5 — Search + filters
17. SearchInput with 200ms debounce
18. FilterBar — 4 dropdowns
19. FilterPills
20. useSearch hook — all filter logic

### Phase 6 — Detail page
22. DetailPage + state-based routing
23. DetailSidebar — project info
24. DetailMain — description, tech, commits
25. CommitTimeline, ContributorList, ReferenceFiles, DeploymentBadges

### Phase 7 — Quick actions
27. Rust commands/actions.rs — open editor/terminal/github
28. Wire buttons + Toast for copy

### Phase 8 — Scan trigger
30. Rust commands/scan.rs — trigger_scan
31. Scan button with loading + auto-refresh

### Phase 9 — Polish
33. Dark mode, vibrancy, empty states, keyboard shortcuts
