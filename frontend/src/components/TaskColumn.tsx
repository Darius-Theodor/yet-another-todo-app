import type { TaskColumnProps } from '../types';
import { TaskCard } from './TaskCard';

export function TaskColumn({ title, status, tasks, onStatusChange, onDelete }: TaskColumnProps) {
  const columnTasks = tasks.filter(task => task.status === status);

  const getColumnStyle = () => {
    switch (status) {
      case 'todo':
        return 'bg-blue-50 border-blue-200';
      case 'inprogress':
        return 'bg-amber-50 border-amber-200';
      case 'done':
        return 'bg-emerald-50 border-emerald-200';
    }
  };

  const getTitleStyle = () => {
    switch (status) {
      case 'todo':
        return 'text-blue-700';
      case 'inprogress':
        return 'text-amber-700';
      case 'done':
        return 'text-emerald-700';
    }
  };

  const getBadgeStyle = () => {
    switch (status) {
      case 'todo':
        return 'bg-blue-100 text-blue-700';
      case 'inprogress':
        return 'bg-amber-100 text-amber-700';
      case 'done':
        return 'bg-emerald-100 text-emerald-700';
    }
  };

  return (
    <div className={`${getColumnStyle()} rounded-lg p-4 border`}>
      {/* Spalten-Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className={`font-semibold ${getTitleStyle()}`}>{title}</h2>
        <span className={`${getBadgeStyle()} px-2 py-1 rounded text-xs font-medium`}>
          {columnTasks.length}
        </span>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {columnTasks.map(task => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />
        ))}

        {/* Empty State */}
        {columnTasks.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-gray-400">Keine Tasks</p>
          </div>
        )}
      </div>
    </div>
  );
}
