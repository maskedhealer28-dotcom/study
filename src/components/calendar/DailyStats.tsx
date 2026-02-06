import { eachDayOfInterval, endOfWeek, format, startOfWeek } from 'date-fns';
import type { StudyEvent } from '@/types/study';

export const DailyStats = ({ date, events }: { date: Date; events: StudyEvent[] }) => {
  const days = eachDayOfInterval({ start: startOfWeek(date), end: endOfWeek(date) });
  const counts = days.map((day) => events.filter((event) => event.date === format(day, 'yyyy-MM-dd')).length);
  const max = Math.max(1, ...counts);

  return (
    <div className="flex items-end gap-2 overflow-x-auto rounded-xl border p-3">
      {days.map((day, index) => (
        <div key={day.toISOString()} className="flex min-w-10 flex-col items-center gap-1">
          <div className="w-6 rounded bg-slate-500" style={{ height: `${(counts[index] / max) * 60 + 8}px` }} />
          <span className="text-[10px]">{format(day, 'EE')}</span>
        </div>
      ))}
    </div>
  );
};
