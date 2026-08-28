import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { TaskSummary } from './components/TaskSummary';
import { AddTaskForm } from './components/AddTaskForm';
import { TaskFilters } from './components/TaskFilters';
import { TaskList } from './components/TaskList';
import type { Task, FilterType, Priority, DummyJsonResponse } from './types/task';
import './App.css';

const LOCAL_STORAGE_TASKS_KEY = 'taskflow_tasks_v1';
const LOCAL_STORAGE_THEME_KEY = 'taskflow_theme_mode';

export const App: React.FC = () => {
  // --- 1. React States ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadRequest, setReloadRequest] = useState(0);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_THEME_KEY);
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // --- 2. Theme Side Effect ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem(LOCAL_STORAGE_THEME_KEY, JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  // --- 3. Initial API Data Fetch (useEffect - Requirement 9 & 10) ---
  useEffect(() => {
    let cancelled = false;

    const loadInitialTasks = async () => {
      try {
        // The API request always runs on startup, as required by the assignment.
        const response = await fetch('https://dummyjson.com/todos?limit=8');
        if (!response.ok) {
          throw new Error(`Server returned status: ${response.status} (${response.statusText})`);
        }
        const data: DummyJsonResponse = await response.json();
        const priorities: Priority[] = ['low', 'medium', 'high'];
        const apiTasks: Task[] = data.todos.map((todo, index) => ({
          id: todo.id,
          todo: todo.todo,
          completed: todo.completed,
          priority: priorities[index % 3],
          createdAt: 'Imported',
        }));

        const localData = localStorage.getItem(LOCAL_STORAGE_TASKS_KEY);
        let initialTasks = apiTasks;

        if (localData) {
          try {
            const savedTasks: unknown = JSON.parse(localData);
            if (Array.isArray(savedTasks) && savedTasks.length > 0) {
              initialTasks = savedTasks as Task[];
            }
          } catch {
            // Invalid saved data is ignored and replaced by the API result.
          }
        }

        if (!cancelled) {
          setTasks(initialTasks);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const errorMessage = err instanceof Error ? err.message : 'Unknown network error';
          setError(`Failed to load tasks: ${errorMessage}`);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadInitialTasks();

    return () => {
      cancelled = true;
    };
  }, [reloadRequest]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadRequest((request) => request + 1);
  }, []);

  // Sync tasks to localStorage whenever tasks state updates
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(LOCAL_STORAGE_TASKS_KEY, JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  // --- 4. State Modification Handlers (Immutable Updates) ---
  const handleAddTask = (title: string, priority: Priority) => {
    const newTask: Task = {
      id: Date.now(),
      todo: title,
      completed: false,
      priority,
      createdAt: 'Today',
    };
    // Immutable state addition (spread operator)
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const handleToggleTask = (id: number) => {
    // Immutable state update (map)
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: number) => {
    // Immutable state deletion (filter)
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleEditTask = (id: number, newTitle: string, newPriority: Priority) => {
    // Immutable state edit (map)
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, todo: newTitle, priority: newPriority } : task
      )
    );
  };

  const handleClearCompleted = () => {
    // Immutable batch removal
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  };

  // --- 5. Derived Values & Computations (No redundant state!) ---
  const totalTasks = tasks.length;
  const completedTasks = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);
  const remainingTasks = totalTasks - completedTasks;

  // Filter & Search derived list
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // 1. Status Filter
      if (filter === 'pending' && task.completed) return false;
      if (filter === 'completed' && !task.completed) return false;

      // 2. Search Query (case-insensitive)
      if (searchQuery.trim() !== '') {
        const matches = task.todo.toLowerCase().includes(searchQuery.toLowerCase());
        if (!matches) return false;
      }

      return true;
    });
  }, [tasks, filter, searchQuery]);

  return (
    <div className="app-layout">
      <div className="app-container">
        {/* Requirement 1: Application Header */}
        <Header darkMode={darkMode} onToggleTheme={toggleTheme} />

        <main className="app-main-content">
          {/* Requirement 2: Task Summary */}
          <TaskSummary
            total={totalTasks}
            completed={completedTasks}
            remaining={remainingTasks}
          />

          {/* Requirement 3: Add Task Form */}
          <AddTaskForm onAddTask={handleAddTask} />

          {/* Requirement 7: Task Filters & Search */}
          <TaskFilters
            currentFilter={filter}
            onFilterChange={setFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            counts={{
              all: totalTasks,
              pending: remainingTasks,
              completed: completedTasks,
            }}
            onClearCompleted={handleClearCompleted}
          />

          {/* Requirement 4, 8, 10: Task List Container */}
          <TaskList
            tasks={filteredTasks}
            loading={loading}
            error={error}
            currentFilter={filter}
            searchQuery={searchQuery}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
            onRetry={handleRetry}
          />
        </main>

        <footer className="app-footer">
          <p>
            TaskFlow &bull; Frontend Practical Assignment &bull; Built with React & TypeScript
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
