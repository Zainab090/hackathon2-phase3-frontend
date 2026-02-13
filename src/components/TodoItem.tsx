import React, { useState } from 'react';
import { Todo } from '../services/api';
import { Edit3, Trash2, Check, X, Calendar, Clock } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onUpdate,
  onDelete,
  onToggleComplete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);

  const handleSave = () => {
    onUpdate(todo.id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  return (
    <li className="list-none group">
      <div
        className={`p-5 rounded-2xl border transition-all duration-300 ${
          todo.completed
            ? 'bg-neutral-900 border-neutral-800 opacity-60'
            : 'bg-neutral-900 border-neutral-800 hover:border-teal-500'
        }`}
      >
        <div className="flex justify-between items-start">
          <div className="flex flex-1 items-start gap-4">

            {/* Toggle Complete */}
            <button
              onClick={() => onToggleComplete(todo.id)}
              className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition ${
                todo.completed
                  ? 'bg-teal-500 border-teal-500 text-black'
                  : 'border-neutral-600 hover:border-teal-400'
              }`}
            >
              {todo.completed && <Check className="h-4 w-4 stroke-[3px]" />}
            </button>

            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={2}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="px-3 py-1.5 bg-teal-500 text-black text-xs rounded-lg font-medium"
                    >
                      <Check className="h-3 w-3 inline mr-1" />
                      Apply
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-3 py-1.5 bg-neutral-700 text-neutral-200 text-xs rounded-lg"
                    >
                      <X className="h-3 w-3 inline mr-1" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3
                    className={`font-medium ${
                      todo.completed
                        ? 'line-through text-neutral-500'
                        : 'text-neutral-100'
                    }`}
                  >
                    {todo.title}
                  </h3>

                  {todo.description && (
                    <p className="text-sm text-neutral-400 mt-1">
                      {todo.description}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          {!isEditing && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-neutral-500 hover:text-teal-400"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-2 text-neutral-500 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-neutral-800 flex justify-between text-[10px] uppercase tracking-wider text-neutral-500">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {new Date(todo.created_at).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(todo.updated_at).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      </div>
    </li>
  );
};

export default TodoItem;
