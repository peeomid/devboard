interface TitlebarProps {
  onScan: () => void;
  scanning: boolean;
}

export default function Titlebar({ onScan, scanning }: TitlebarProps) {
  return (
    <div
      data-tauri-drag-region
      className="titlebar-drag flex h-12 shrink-0 items-center justify-between border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80"
    >
      {/* Offset for macOS traffic lights */}
      <div data-tauri-drag-region className="flex flex-1 items-center gap-3 pl-16">
        <span data-tauri-drag-region className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Devboard
        </span>
      </div>
      <button
        onClick={onScan}
        disabled={scanning}
        className="no-drag rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-gray-800 disabled:opacity-50 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
      >
        {scanning ? "Scanning..." : "Scan Projects"}
      </button>
    </div>
  );
}
