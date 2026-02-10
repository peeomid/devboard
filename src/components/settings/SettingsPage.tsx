import { useState, useCallback } from "react";
import { open } from "@tauri-apps/plugin-dialog";
import { useSettings } from "../../hooks/useSettings";

interface SettingsPageProps {
  onBack: () => void;
  onToast: (message: string) => void;
  onScanAfterChange: () => void;
}

export default function SettingsPage({ onBack, onToast, onScanAfterChange }: SettingsPageProps) {
  const {
    settings,
    loading,
    error,
    addFolder,
    removeFolder,
    updateCutoffDays,
    updateAppSettings,
  } = useSettings();

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">Loading settings...</div>
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <div className="text-sm text-red-500">Failed to load settings</div>
        <p className="text-xs text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-6 py-3 dark:border-gray-800 dark:bg-gray-900">
        <button
          onClick={onBack}
          className="rounded-lg p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Settings</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto flex max-w-2xl flex-col gap-8">
          <FoldersSection
            folders={settings.folders}
            onAdd={async (path) => {
              try {
                await addFolder(path);
                onToast("Folder added");
                onScanAfterChange();
              } catch (e) {
                onToast(`Failed: ${e}`);
              }
            }}
            onRemove={async (path) => {
              try {
                await removeFolder(path);
                onToast("Folder removed");
              } catch (e) {
                onToast(`Failed: ${e}`);
              }
            }}
          />
          <CutoffSection
            cutoffDays={settings.cutoff_days}
            onUpdate={async (days) => {
              try {
                await updateCutoffDays(days);
                onToast("Cutoff updated — re-scan to apply");
              } catch (e) {
                onToast(`Failed: ${e}`);
              }
            }}
          />
          <AppsSection
            editor={settings.editor}
            terminal={settings.terminal}
            onUpdate={async (editor, terminal) => {
              try {
                await updateAppSettings(editor, terminal);
                onToast("App preferences saved");
              } catch (e) {
                onToast(`Failed: ${e}`);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Scan Folders ────────────────────────────────────────────────────

interface FoldersSectionProps {
  folders: string[];
  onAdd: (path: string) => void;
  onRemove: (path: string) => void;
}

function FoldersSection({ folders, onAdd, onRemove }: FoldersSectionProps) {
  const [removing, setRemoving] = useState<string | null>(null);

  const handleAdd = useCallback(async () => {
    const selected = await open({ directory: true, multiple: false, title: "Select folder to scan" });
    if (selected) {
      onAdd(selected as string);
    }
  }, [onAdd]);

  const handleRemove = useCallback(
    (path: string) => {
      if (removing === path) {
        // Second click → confirm
        onRemove(path);
        setRemoving(null);
      } else {
        setRemoving(path);
        // Auto-reset after 3 seconds
        setTimeout(() => setRemoving(null), 3000);
      }
    },
    [removing, onRemove],
  );

  return (
    <section>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Scan Folders
      </h3>
      <p className="mb-3 text-xs text-gray-400 dark:text-gray-500">
        Parent folders to scan for git repos
      </p>
      <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        {folders.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-gray-400 dark:text-gray-500">
            No folders configured. Add one to get started.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {folders.map((folder) => (
              <li key={folder} className="flex items-center justify-between px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <svg
                    className="h-4 w-4 shrink-0 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                    />
                  </svg>
                  <span className="truncate text-sm text-gray-700 dark:text-gray-300">
                    {folder.replace(/^\/Users\/[^/]+/, "~")}
                  </span>
                </div>
                <button
                  onClick={() => handleRemove(folder)}
                  className="ml-3 shrink-0 rounded-md px-2 py-1 text-xs text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
                >
                  {removing === folder ? "Confirm?" : "Remove"}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t border-gray-100 px-4 py-3 dark:border-gray-800">
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Folder
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Paused Threshold ────────────────────────────────────────────────

interface CutoffSectionProps {
  cutoffDays: number;
  onUpdate: (days: number) => void;
}

function CutoffSection({ cutoffDays, onUpdate }: CutoffSectionProps) {
  const [value, setValue] = useState(String(cutoffDays));
  const [dirty, setDirty] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setDirty(e.target.value !== String(cutoffDays));
  };

  const handleSave = () => {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 1) return;
    onUpdate(num);
    setDirty(false);
  };

  return (
    <section>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Paused Threshold
      </h3>
      <p className="mb-3 text-xs text-gray-400 dark:text-gray-500">
        Days of no commits before a project is marked "paused"
      </p>
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
        <label className="text-sm text-gray-700 dark:text-gray-300">Days inactive</label>
        <input
          type="number"
          min={1}
          value={value}
          onChange={handleChange}
          onKeyDown={(e) => e.key === "Enter" && dirty && handleSave()}
          className="w-20 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
        {dirty && (
          <button
            onClick={handleSave}
            className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Save
          </button>
        )}
        <span className="text-xs text-gray-400 dark:text-gray-500">
          Re-scan needed after changing
        </span>
      </div>
    </section>
  );
}

// ── Default Apps ────────────────────────────────────────────────────

interface AppsSectionProps {
  editor: string;
  terminal: string;
  onUpdate: (editor: string, terminal: string) => void;
}

const EDITORS = ["zed", "code", "cursor", "subl", "nova", "idea"];
const TERMINALS = ["Warp", "iTerm", "Terminal", "Alacritty", "kitty"];

function AppsSection({ editor, terminal, onUpdate }: AppsSectionProps) {
  const [editorVal, setEditorVal] = useState(editor);
  const [terminalVal, setTerminalVal] = useState(terminal);
  const dirty = editorVal !== editor || terminalVal !== terminal;

  return (
    <section>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        Default Apps
      </h3>
      <p className="mb-3 text-xs text-gray-400 dark:text-gray-500">
        Which apps to use for "Open in Editor" and "Open Terminal" actions
      </p>
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-3">
          <label className="w-20 text-sm text-gray-700 dark:text-gray-300">Editor</label>
          <select
            value={editorVal}
            onChange={(e) => setEditorVal(e.target.value)}
            className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {EDITORS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <label className="w-20 text-sm text-gray-700 dark:text-gray-300">Terminal</label>
          <select
            value={terminalVal}
            onChange={(e) => setTerminalVal(e.target.value)}
            className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {TERMINALS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        {dirty && (
          <div className="flex justify-end">
            <button
              onClick={() => onUpdate(editorVal, terminalVal)}
              className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
            >
              Save
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
