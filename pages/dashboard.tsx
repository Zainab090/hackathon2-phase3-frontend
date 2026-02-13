import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../src/services/auth';
import api, { Todo } from '../src/services/api';
import TodoForm from '../src/components/TodoForm';
import TodoList from '../src/components/TodoList';
import { User, LogOut } from 'lucide-react';
import ChatBotWidget from '../src/components/ChatBotWidget';

const Dashboard = () => {
  const { user, signout, isAuthenticated, loading } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated()) router.push('/signin');
    fetchTodos();
  }, [loading]);

  const fetchTodos = async () => {
    const data = await api.getTodos();
    setTodos(data);
  };

  return (
    <div className="min-h-screen bg-neutral-950">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold tracking-wide">
            Task<span className="text-teal-400">Forge</span>
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg">
              <User className="h-4 w-4 text-teal-400" />
              <span className="text-sm text-neutral-300">
                {user?.email.split('@')[0]}
              </span>
            </div>

            <button
              onClick={() => {
                signout();
                router.push('/signin');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-8">

        {/* Progress */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <h2 className="text-xs uppercase tracking-wider text-neutral-500 mb-4">
            Progress
          </h2>

          <div className="w-full bg-neutral-800 h-2 rounded-full">
            <div
              className="bg-teal-500 h-2 rounded-full"
              style={{
                width: `${todos.length
                  ? (todos.filter(t => t.completed).length / todos.length) * 100
                  : 0}%`
              }}
            />
          </div>

          <p className="text-sm text-neutral-400 mt-2">
            {todos.filter(t => t.completed).length} of {todos.length} completed
          </p>
        </div>

        {/* Todo Form */}
        <TodoForm onAddTodo={async (title, desc) => {
          const todo = await api.createTodo(title, desc);
          setTodos([todo, ...todos]);
        }} />

        {/* Todo List */}
        <div className="lg:col-span-2">
          <TodoList
            todos={todos}
            onUpdateTodo={async (id, updates) => {
              const updated = await api.updateTodo(id, updates);
              setTodos(todos.map(t => t.id === id ? updated : t));
            }}
            onDeleteTodo={async id => {
              await api.deleteTodo(id);
              setTodos(todos.filter(t => t.id !== id));
            }}
            onToggleComplete={async id => {
              const updated = await api.toggleTodoCompletion(id);
              setTodos(todos.map(t => t.id === id ? updated : t));
            }}
          />
        </div>
      </main>

      <ChatBotWidget />
    </div>
  );
};

export default Dashboard;
