import { useEffect, useMemo, useRef, useState } from 'react';
import { formatISO } from 'date-fns';
import type { AppMode, AppState, StudyEvent, Subject } from '@/types/study';
import { calculateEventDates, modeFilter } from '@/lib/utils';

const STORAGE_KEY = 'offline-study-planner-v1';

const defaultState: AppState = {
  subjects: [],
  events: [],
  uiPreferences: {
    theme: 'light',
    lastSelectedDate: formatISO(new Date(), { representation: 'date' }),
    lastMode: 'new',
  },
};

const readState = (): AppState => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    return { ...defaultState, ...JSON.parse(raw) } as AppState;
  } catch {
    return defaultState;
  }
};

export const useStudyStore = () => {
  const [state, setState] = useState<AppState>(() => readState());
  const idCounter = useRef(state.subjects.length + state.events.length + 1);

  const id = () => {
    const current = idCounter.current;
    idCounter.current += 1;
    return `local-${current}`;
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.classList.toggle('dark', state.uiPreferences.theme === 'dark');
  }, [state]);

  const setMode = (mode: AppMode) => {
    setState((prev) => ({
      ...prev,
      uiPreferences: { ...prev.uiPreferences, lastMode: mode },
    }));
  };

  const setDate = (date: string) => {
    setState((prev) => ({
      ...prev,
      uiPreferences: { ...prev.uiPreferences, lastSelectedDate: date },
    }));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      uiPreferences: { ...prev.uiPreferences, theme: prev.uiPreferences.theme === 'dark' ? 'light' : 'dark' },
    }));
  };

  const addSubject = (name: string, color: string) => {
    const subject: Subject = { id: id(), name, color };
    setState((prev) => ({ ...prev, subjects: [...prev.subjects, subject] }));
    return subject;
  };

  const generateEvents = (subjectId: string, chapterTitle: string, startDate: Date, count: number) => {
    const dates = calculateEventDates(startDate, count);
    const events: StudyEvent[] = dates.map((date, index) => ({
      id: id(),
      subjectId,
      chapterTitle,
      date: formatISO(date, { representation: 'date' }),
      reviewIndex: index + 1,
      completed: false,
      deleted: false,
      wasCompletedBeforeDelete: false,
    }));
    setState((prev) => ({ ...prev, events: [...prev.events, ...events] }));
  };

  const updateMany = (ids: string[], fn: (e: StudyEvent) => StudyEvent) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((event) => (ids.includes(event.id) ? fn(event) : event)),
    }));
  };

  const markDone = (ids: string[]) => updateMany(ids, (e) => ({ ...e, completed: true }));
  const undoDone = (ids: string[]) => updateMany(ids, (e) => ({ ...e, completed: false }));
  const regenerate = (ids: string[], startDate: Date) => {
    setState((prev) => {
      const selected = prev.events.filter((event) => ids.includes(event.id));
      const grouped = new Map<string, StudyEvent[]>();
      for (const event of selected) {
        const key = `${event.subjectId}::${event.chapterTitle}`;
        const bucket = grouped.get(key) ?? [];
        bucket.push(event);
        grouped.set(key, bucket);
      }

      const nextById = new Map<string, string>();
      grouped.forEach((events) => {
        const sorted = [...events].sort((a, b) => a.reviewIndex - b.reviewIndex);
        const dates = calculateEventDates(startDate, sorted.length);
        sorted.forEach((event, index) => {
          nextById.set(event.id, formatISO(dates[index], { representation: 'date' }));
        });
      });

      return {
        ...prev,
        events: prev.events.map((event) =>
          nextById.has(event.id) ? { ...event, date: nextById.get(event.id)!, completed: false, deleted: false } : event,
        ),
      };
    });
  };
  const softDelete = (ids: string[]) =>
    updateMany(ids, (e) => ({ ...e, deleted: true, wasCompletedBeforeDelete: e.completed }));
  const restore = (ids: string[]) =>
    updateMany(ids, (e) => ({ ...e, deleted: false, completed: e.wasCompletedBeforeDelete }));

  const permanentDelete = (ids: string[]) => {
    setState((prev) => ({ ...prev, events: prev.events.filter((e) => !ids.includes(e.id)) }));
  };

  const filteredEvents = useMemo(
    () => state.events.filter((event) => modeFilter(event, state.uiPreferences.lastMode)),
    [state.events, state.uiPreferences.lastMode],
  );

  return {
    state,
    filteredEvents,
    setMode,
    setDate,
    toggleTheme,
    addSubject,
    generateEvents,
    markDone,
    undoDone,
    regenerate,
    softDelete,
    restore,
    permanentDelete,
  };
};
