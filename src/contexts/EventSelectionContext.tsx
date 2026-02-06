import { createContext, useContext, useState, type ReactNode } from 'react';

interface EventSelectionContextValue {
  selectedIds: string[];
  toggleSelection: (id: string) => void;
  clearSelection: () => void;
  selectionMode: boolean;
}

const EventSelectionContext = createContext<EventSelectionContextValue | null>(null);

export const EventSelectionProvider = ({ children }: { children: ReactNode }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((current) => current !== id) : [...prev, id]));
  };

  const clearSelection = () => setSelectedIds([]);

  return (
    <EventSelectionContext.Provider
      value={{ selectedIds, toggleSelection, clearSelection, selectionMode: selectedIds.length > 0 }}
    >
      {children}
    </EventSelectionContext.Provider>
  );
};

export const useEventSelection = () => {
  const context = useContext(EventSelectionContext);
  if (!context) throw new Error('useEventSelection must be used within EventSelectionProvider');
  return context;
};
