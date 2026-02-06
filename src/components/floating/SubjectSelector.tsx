import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Subject } from '@/types/study';

export const SubjectSelector = ({ subjects, onAdd, value, onChange }: {
  subjects: Subject[]; onAdd: (name: string, color: string) => void; value: string; onChange: (id: string) => void;
}) => {
  const [name, setName] = useState('');
  return (
    <div className="rounded-2xl bg-white/80 p-2 shadow dark:bg-slate-900/80">
      <select value={value} onChange={(e) => onChange(e.target.value)} className="rounded-lg border p-2 text-sm">
        <option value="">Select subject</option>
        {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
      </select>
      <div className="mt-2 flex gap-2">
        <Input placeholder="New subject" value={name} onChange={(e) => setName(e.target.value)} />
        <Button onClick={() => { if (name.trim()) { onAdd(name.trim(), 'hsl(220 70% 55%)'); setName(''); } }}>Add</Button>
      </div>
    </div>
  );
};
