import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ThemeToggle = ({ dark, onToggle }: { dark: boolean; onToggle: () => void }) => (
  <Button className="h-12 w-12 rounded-full p-0" onClick={onToggle}>{dark ? <Sun size={18} /> : <Moon size={18} />}</Button>
);
