import { useState } from 'react';
import { type Task, type TaskStatus } from '../types';
import { TaskColumn } from './TaskColumn';

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    // Dummy-Daten zum Testen
    {
      id: '1',
      title: 'Erste Task',
      description: 'Das ist ein Test',
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Zweite Task',
      status: 'inprogress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Dritte Task',
      description: 'Diese Task ist bereits erledigt',
      status: 'done',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const handleStatusChange = (id: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, status: newStatus, updatedAt: new Date().toISOString() } : task
      )
    );
  };

  const handleDelete = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TaskColumn
          title="To Do"
          status="todo"
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
        <TaskColumn
          title="In Progress"
          status="inprogress"
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
        <TaskColumn
          title="Done"
          status="done"
          tasks={tasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
