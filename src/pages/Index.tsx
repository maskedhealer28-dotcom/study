import { useMemo, useState } from 'react';
import { parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { MonthlyCalendar } from '@/components/calendar/MonthlyCalendar';
import { WeeklyView } from '@/components/calendar/WeeklyView';
import { DailyStats } from '@/components/calendar/DailyStats';
import { ThemeToggle } from '@/components/floating/ThemeToggle';
import { SubjectSelector } from '@/components/floating/SubjectSelector';
import { FilterSelector } from '@/components/floating/FilterSelector';
import { ModeSelector } from '@/components/floating/ModeSelector';
import { DatePickerWithDelete } from '@/components/floating/DatePickerWithDelete';
import { ChapterInput } from '@/components/floating/ChapterInput';
import { MarkAsDoneButton } from '@/components/floating/MarkAsDoneButton';
import { GeneratePanel } from '@/components/floating/GeneratePanel';
import { useStudyStore } from '@/hooks/useStudyStore';
import { AppModeContext } from '@/contexts/AppModeContext';
import { EventSelectionProvider, useEventSelection } from '@/contexts/EventSelectionContext';
import { springTransition } from '@/lib/transitions';

const IndexContent = () => {
  const store = useStudyStore();
  const { selectedIds, toggleSelection, clearSelection, selectionMode } = useEventSelection();
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [filter, setFilter] = useState('all');
  const [pendingChapter, setPendingChapter] = useState('');

  const mode = store.state.uiPreferences.lastMode;
  const selectedDate = store.state.uiPreferences.lastSelectedDate;

  const displayEvents = useMemo(() => {
    const byFilter = filter === 'all' ? store.filteredEvents : store.filteredEvents.filter((e) => e.subjectId === filter);
    return byFilter.sort((a, b) => a.date.localeCompare(b.date));
  }, [filter, store.filteredEvents]);

  const handleGenerateAction = () => {
    if (!selectedIds.length) return;
    if (mode === 'archive') store.undoDone(selectedIds);
    else if (mode === 'trash') store.restore(selectedIds);
    clearSelection();
    toast.success('Action completed');
  };

  const handleDelete = () => {
    if (!selectedIds.length) return;
    if (mode === 'trash') store.permanentDelete(selectedIds);
    else store.softDelete(selectedIds);
    clearSelection();
  };

  return (
    <AppModeContext.Provider value={{ mode, setMode: (next) => { store.setMode(next); clearSelection(); } }}>
      <div className="relative min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-24 text-slate-900 dark:from-slate-950 dark:to-slate-900 dark:text-slate-100">
        <div className="absolute inset-0 -z-10" />
        <main className="relative z-[35] space-y-6">
          <MonthlyCalendar date={parseISO(selectedDate)} events={displayEvents} subjects={store.state.subjects} onDayClick={store.setDate} />
          <DailyStats date={parseISO(selectedDate)} events={displayEvents} />
          <WeeklyView events={displayEvents} subjects={store.state.subjects} selectedIds={selectedIds} onToggle={toggleSelection} />
        </main>

        <div className="fixed left-4 top-4 z-50 flex items-start gap-3">
          <ThemeToggle dark={store.state.uiPreferences.theme === 'dark'} onToggle={store.toggleTheme} />
          <motion.div layoutId="subject-filter" transition={springTransition}>
            {selectionMode ? (
              <FilterSelector subjects={store.state.subjects} value={filter} onChange={setFilter} />
            ) : (
              <SubjectSelector
                subjects={store.state.subjects}
                value={selectedSubjectId}
                onChange={setSelectedSubjectId}
                onAdd={(name, color) => {
                  const s = store.addSubject(name, color);
                  setSelectedSubjectId(s.id);
                }}
              />
            )}
          </motion.div>
        </div>

        <div className="fixed right-4 top-4 z-50">
          <ModeSelector mode={mode} onChange={(next) => { store.setMode(next); clearSelection(); }} />
        </div>

        <div className="fixed bottom-4 left-4 z-50">
          <DatePickerWithDelete selectionMode={selectionMode} date={selectedDate} onDate={store.setDate} onDelete={handleDelete} />
        </div>

        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
          <motion.div layoutId="chapter-done" transition={springTransition}>
            {selectionMode ? (
              <MarkAsDoneButton onClick={() => { store.markDone(selectedIds); clearSelection(); }} />
            ) : (
              <ChapterInput onSubmit={setPendingChapter} />
            )}
          </motion.div>
        </div>

        <div className="fixed bottom-4 right-4 z-50">
          {selectionMode ? (
            <GeneratePanel mode={mode} onAction={handleGenerateAction} />
          ) : (
            <GeneratePanel
              mode={mode}
              onAction={() => {
                if (!selectedSubjectId || !pendingChapter) return;
                store.generateEvents(selectedSubjectId, pendingChapter, parseISO(selectedDate), 6);
                setPendingChapter('');
              }}
            />
          )}
        </div>
      </div>
    </AppModeContext.Provider>
  );
};

const Index = () => (
  <EventSelectionProvider>
    <IndexContent />
  </EventSelectionProvider>
);

export default Index;
