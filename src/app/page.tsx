'use client';

import React, { useState, useEffect } from 'react';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import { Sparkles, Moon, Sun } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('premium-todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }

    // Check system preference for dark mode
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }

    setIsLoading(false);
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('premium-todos', JSON.stringify(todos));
    }
  }, [todos, isLoading]);

  // Apply theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <main className="auth-container">
      <div className="glass-card">
        <header style={{ position: 'relative' }}>
          <button
            className="btn-icon"
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{ position: 'absolute', right: '-20px', top: '-20px' }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <h1>
            TaskMaster <Sparkles size={24} style={{ display: 'inline', verticalAlign: 'middle', color: '#fbbf24' }} />
          </h1>
          <p className="subtitle">Elevate your productivity with elegance.</p>
        </header>

        <AddTodoForm onAdd={addTodo} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {todos.length > 0 && (
          <footer style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {todos.filter(t => !t.completed).length} items remaining
          </footer>
        )}
      </div>
    </main>
  );
}
