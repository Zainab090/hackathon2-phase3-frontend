import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface Props {
  onAddTodo: (title: string, description?: string) => void;
}

export default function TodoForm({ onAddTodo }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAddTodo(title, description);
        setTitle('');
        setDescription('');
      }}
      className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4"
    >
      <input
        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm resize-none focus:ring-2 focus:ring-teal-500"
        placeholder="Optional description..."
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="flex items-center gap-2 bg-teal-500 text-black px-5 py-2.5 rounded-lg font-medium hover:bg-teal-400">
        <Plus className="h-4 w-4" />
        Create Task
      </button>
    </form>
  );
}
