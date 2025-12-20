import { Task } from '../types/types';
import { randomUUID } from 'crypto';

// Mock-Daten
export let tasks: Task[] = [
  {
    id: randomUUID().split('-')[0],
    title: 'Backend Setup',
    description: 'Express Server mit TypeScript',
    status: 'done',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: randomUUID().split('-')[0],
    title: 'Frontend Setup',
    description: 'React mit Vite',
    status: 'inprogress',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: randomUUID().split('-')[0],
    title: 'API Integration',
    description: 'Frontend mit Backend verbinden',
    status: 'todo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const generateId = (): string => {
  return randomUUID().split('-')[0];
};
