import { useState, useEffect, useCallback } from "react";
import type { Project } from "./types/project";
import { useProjects } from "./hooks/useProjects";
import { triggerScan } from "./services/tauri";
import AppShell from "./components/layout/AppShell";
import Titlebar from "./components/layout/Titlebar";
import DashboardPage from "./components/dashboard/DashboardPage";
import DetailPage from "./components/detail/DetailPage";
import SettingsPage from "./components/settings/SettingsPage";
import Toast from "./components/shared/Toast";

type View =
  | { page: "dashboard" }
  | { page: "detail"; project: Project }
  | { page: "settings" };

export default function App() {
  const { projects, loading, error, refresh } = useProjects();
  const [view, setView] = useState<View>({ page: "dashboard" });
  const [scanning, setScanning] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });

  const showToast = useCallback((message: string) => {
    setToast({ visible: true, message });
  }, []);

  const handleScan = useCallback(async () => {
    setScanning(true);
    try {
      await triggerScan();
      await refresh();
      showToast("Scan complete");
    } catch (e) {
      showToast(`Scan failed: ${e}`);
    } finally {
      setScanning(false);
    }
  }, [refresh, showToast]);

  const handleCopyPath = useCallback(() => {
    if (view.page === "detail") {
      navigator.clipboard.writeText(view.project.path);
      showToast("Path copied to clipboard");
    }
  }, [view, showToast]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Esc → go back to dashboard
      if (e.key === "Escape" && view.page !== "dashboard") {
        setView({ page: "dashboard" });
      }
      // Cmd+F → focus search (handled by browser default, but prevent if not on dashboard)
      if (e.key === "f" && e.metaKey && view.page !== "dashboard") {
        e.preventDefault();
        setView({ page: "dashboard" });
      }
      // Cmd+, → open settings
      if (e.key === "," && e.metaKey) {
        e.preventDefault();
        setView({ page: "settings" });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [view]);

  return (
    <AppShell>
      <Titlebar
        onScan={handleScan}
        scanning={scanning}
        onSettings={() => setView({ page: "settings" })}
      />
      {view.page === "settings" ? (
        <SettingsPage
          onBack={() => setView({ page: "dashboard" })}
          onToast={showToast}
          onScanAfterChange={async () => {
            await handleScan();
          }}
        />
      ) : loading ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">Loading projects...</div>
        </div>
      ) : error ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <div className="text-sm text-red-500">Failed to load projects</div>
          <p className="text-xs text-gray-500">{error}</p>
          <button
            onClick={refresh}
            className="mt-2 rounded-lg bg-gray-900 px-3 py-1.5 text-xs text-white dark:bg-gray-100 dark:text-gray-900"
          >
            Retry
          </button>
        </div>
      ) : view.page === "dashboard" ? (
        <DashboardPage
          projects={projects}
          onSelect={(p) => setView({ page: "detail", project: p })}
        />
      ) : (
        <DetailPage
          project={view.project}
          onBack={() => setView({ page: "dashboard" })}
          onCopyPath={handleCopyPath}
        />
      )}
      <Toast
        message={toast.message}
        visible={toast.visible}
        onClose={() => setToast({ visible: false, message: "" })}
      />
    </AppShell>
  );
}
