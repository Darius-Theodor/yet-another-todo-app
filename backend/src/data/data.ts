import { Task } from '../types/types';

// Mockup Datenbank
export let tasks: Task[] = [
  {
    id: '1',
    title: 'Backend Setup',
    description: 'Express Server mit TypeScript',
    status: 'done',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Frontend Setup',
    description: 'React mit Vite',
    status: 'inprogress',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'API Integration',
    description: 'Frontend mit Backend verbinden',
    status: 'todo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Helper: Nächste ID generieren
export const generateId = (): string => {
  return Date.now().toString();
};
