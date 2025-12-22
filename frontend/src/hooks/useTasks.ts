import { useState, useEffect } from 'react';
import type { Task, TaskStatus } from '../types';
import { fetchTasks, createTask, updateTaskStatus, deleteTask } from '../services/api';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTask = await createTask(taskData);

      setTasks(prev => [...prev, newTask]);

      return newTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create task';
      setError(message);
      throw err;
    }
  };

  const changeStatus = async (id: string, status: TaskStatus) => {
    try {
      const updated = await updateTaskStatus(id, status);

      setTasks(prev => prev.map(task => (task.id === id ? updated : task)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    }
  };

  const removeTask = async (id: string) => {
    try {
      await deleteTask(id);

      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    }
  };

  return {
    tasks,
    isLoading,
    error,
    addTask,
    changeStatus,
    removeTask,
    reload: loadTasks,
  };
}
