import { format, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { springTransition } from '@/lib/transitions';
import type { StudyEvent, Subject } from '@/types/study';

interface Props {
  events: StudyEvent[];
  subjects: Subject[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export const WeeklyView = ({ events, subjects, selectedIds, onToggle }: Props) => {
  const subjectById = Object.fromEntries(subjects.map((subject) => [subject.id, subject]));
  return (
    <div className="space-y-2">
      {events.map((event) => {
        const selected = selectedIds.includes(event.id);
        return (
          <motion.button
            transition={springTransition}
            layout
            onClick={() => onToggle(event.id)}
            key={event.id}
            className="w-full rounded-xl border p-3 text-left"
            style={{ borderColor: subjectById[event.subjectId]?.color, opacity: event.completed ? 0.6 : 1 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{event.chapterTitle}</span>
              <span className="text-xs">{format(parseISO(event.date), 'MMM d')} · R{event.reviewIndex}</span>
            </div>
            {selected && <div className="mt-1 text-xs text-slate-500">Selected</div>}
          </motion.button>
        );
      })}
    </div>
  );
};
