import { tasks, generateId } from '../data/data';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/types';

export const taskModel = {
  // Alle Tasks holen
  getAll: (): Task[] => {
    return tasks;
  },

  // Task by ID holen
  getById: (id: string): Task | undefined => {
    return tasks.find(t => t.id === id);
  },

  // Neuen Task erstellen
  create: (data: CreateTaskDTO): Task => {
    const newTask: Task = {
      id: generateId(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    return newTask;
  },

  // Task updaten
  update: (id: string, data: UpdateTaskDTO): Task | null => {
    const task = tasks.find(t => t.id === id);

    if (!task) {
      return null;
    }

    task.status = data.status;
    task.updatedAt = new Date().toISOString();

    return task;
  },

  // Task löschen
  delete: (id: string): boolean => {
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return false;
    }

    tasks.splice(index, 1);
    return true;
  },
};
