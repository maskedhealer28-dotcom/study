export type AppMode = 'new' | 'archive' | 'trash';

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface StudyEvent {
  id: string;
  subjectId: string;
  chapterTitle: string;
  date: string;
  reviewIndex: number;
  completed: boolean;
  deleted: boolean;
  wasCompletedBeforeDelete: boolean;
}

export interface UiPreferences {
  theme: 'light' | 'dark';
  lastSelectedDate: string;
  lastMode: AppMode;
}

export interface AppState {
  subjects: Subject[];
  events: StudyEvent[];
  uiPreferences: UiPreferences;
}
