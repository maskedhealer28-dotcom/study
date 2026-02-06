import type { Subject } from '@/types/study';

export const FilterSelector = ({ subjects, value, onChange }: { subjects: Subject[]; value: string; onChange: (value: string) => void; }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} className="rounded-xl border bg-white/80 p-2 text-sm dark:bg-slate-900/80">
    <option value="all">All subjects</option>
    {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
  </select>
);
