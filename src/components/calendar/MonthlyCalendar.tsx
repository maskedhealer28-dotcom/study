import { eachDayOfInterval, endOfMonth, format, startOfMonth } from 'date-fns';
import type { StudyEvent, Subject } from '@/types/study';

interface Props {
  date: Date;
  events: StudyEvent[];
  subjects: Subject[];
  onDayClick: (date: string) => void;
}

export const MonthlyCalendar = ({ date, events, subjects, onDayClick }: Props) => {
  const days = eachDayOfInterval({ start: startOfMonth(date), end: endOfMonth(date) });
  const colorBySubject = Object.fromEntries(subjects.map((subject) => [subject.id, subject.color]));

  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => {
        const key = format(day, 'yyyy-MM-dd');
        const dayEvents = events.filter((event) => event.date === key);
        return (
          <button key={key} onClick={() => onDayClick(key)} className="rounded-xl border p-2 text-left">
            <div className="text-xs">{format(day, 'd')}</div>
            <div className="mt-2 flex gap-1">
              {dayEvents.slice(0, 4).map((event) => (
                <span
                  key={event.id}
                  className="h-2 w-2 rounded-full"
                  style={{ background: colorBySubject[event.subjectId], opacity: event.completed ? 0.4 : 1 }}
                />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
};
