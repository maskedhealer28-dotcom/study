import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const DatePickerWithDelete = ({ selectionMode, date, onDate, onDelete }: {
  selectionMode: boolean; date: string; onDate: (value: string) => void; onDelete: () => void;
}) => selectionMode ? (
  <Button onClick={onDelete} className="bg-red-600 text-white"><Trash2 size={16} /></Button>
) : (
  <input type="date" className="rounded-xl border bg-white/80 p-2 dark:bg-slate-900/80" value={date} onChange={(e) => onDate(e.target.value)} />
);
