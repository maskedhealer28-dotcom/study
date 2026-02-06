import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';

const schema = z.object({ chapterTitle: z.string().min(1) });

export const ChapterInput = ({ onSubmit }: { onSubmit: (chapter: string) => void }) => {
  const form = useForm<{ chapterTitle: string }>({ resolver: zodResolver(schema), defaultValues: { chapterTitle: '' } });

  return (
    <form onSubmit={form.handleSubmit((data) => { onSubmit(data.chapterTitle); form.reset(); })}>
      <Input placeholder="Chapter/Lesson" {...form.register('chapterTitle')} />
    </form>
  );
};
