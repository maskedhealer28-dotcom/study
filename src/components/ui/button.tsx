import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Button = ({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    className={cn(
      'rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900',
      className,
    )}
    {...props}
  />
);
