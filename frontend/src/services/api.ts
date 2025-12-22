// Base URL deines Backends
const API_BASE = 'http://localhost:3001/api';

// Import der Types
import type { Task, TaskStatus } from '../types';

// Helper-Funktion für Response-Handling
async function handleResponse<T>(response: Response): Promise<T> {
  // HTTP-Fehler prüfen (404, 500, etc.)
  if (!response.ok) {
    // Versuche Error-Message vom Server zu lesen
    const error = await response.json().catch(() => ({
      message: 'Unknown error',
    }));
    throw new Error(error.message || `HTTP Error ${response.status}`);
  }

  // Bei 204 No Content (z.B. nach Delete) kein JSON parsen
  if (response.status === 204) {
    return {} as T;
  }

  // Erfolgreiche Response als JSON parsen
  return response.json();
}

// CRUD Operationen für Tasks

// GET /api/tasks - Alle Tasks laden
export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(`${API_BASE}/tasks`);
  return handleResponse<Task[]>(response);
}

// POST /api/tasks - Neuen Task erstellen
export async function createTask(
  task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Task> {
  const response = await fetch(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });
  return handleResponse<Task>(response);
}

// PATCH /api/tasks/:id - Task Status ändern
export async function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });
  return handleResponse<Task>(response);
}

// DELETE /api/tasks/:id - Task löschen
export async function deleteTask(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
}
