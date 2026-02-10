import { useState, useEffect, useCallback } from "react";
import type { Settings } from "../types/settings";
import {
  getSettings,
  addFolder as addFolderApi,
  removeFolder as removeFolderApi,
  updateCutoffDays as updateCutoffApi,
  updateAppSettings as updateAppApi,
} from "../services/tauri";

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSettings();
      setSettings(data);
    } catch (e) {
      setError(e as string);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addFolder = useCallback(async (path: string) => {
    const updated = await addFolderApi(path);
    setSettings(updated);
    return updated;
  }, []);

  const removeFolder = useCallback(async (path: string) => {
    const updated = await removeFolderApi(path);
    setSettings(updated);
    return updated;
  }, []);

  const updateCutoffDays = useCallback(async (days: number) => {
    const updated = await updateCutoffApi(days);
    setSettings(updated);
    return updated;
  }, []);

  const updateAppSettings = useCallback(async (editor: string, terminal: string) => {
    const updated = await updateAppApi(editor, terminal);
    setSettings(updated);
    return updated;
  }, []);

  return {
    settings,
    loading,
    error,
    refresh,
    addFolder,
    removeFolder,
    updateCutoffDays,
    updateAppSettings,
  };
}
