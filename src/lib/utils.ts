import { clsx, type ClassValue } from 'clsx';
import { addDays } from 'date-fns';
import { twMerge } from 'tailwind-merge';
import type { AppMode, StudyEvent } from '@/types/study';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const calculateEventDates = (start: Date, count: number): Date[] => {
  const dates = [start];
  let current = start;
  for (let i = 1; i < count; i++) {
    current = addDays(current, i);
    dates.push(current);
  }
  return dates;
};

export const modeFilter = (event: StudyEvent, mode: AppMode) => {
  if (mode === 'new') return !event.deleted && !event.completed;
  if (mode === 'archive') return !event.deleted && event.completed;
  return event.deleted;
};
