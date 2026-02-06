import type { AppMode } from '@/types/study';

export const ModeSelector = ({ mode, onChange }: { mode: AppMode; onChange: (mode: AppMode) => void }) => (
  <div className="flex rounded-full bg-white/80 p-1 shadow dark:bg-slate-900/80">
    {(['new', 'archive', 'trash'] as AppMode[]).map((item) => (
      <button
        key={item}
        onClick={() => onChange(item)}
        className={`rounded-full px-3 py-1 text-sm ${mode === item ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : ''}`}
      >
        {item}
      </button>
    ))}
  </div>
);
