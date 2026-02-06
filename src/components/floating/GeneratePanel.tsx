import { Button } from '@/components/ui/button';
import type { AppMode } from '@/types/study';

export const GeneratePanel = ({ mode, onAction }: { mode: AppMode; onAction: () => void }) => {
  const label = mode === 'new' ? 'Generate' : mode === 'archive' ? 'Undo' : 'Restore';
  return <Button onClick={onAction}>{label}</Button>;
};
