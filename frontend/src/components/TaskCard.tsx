import type { TaskCardProps } from '../types';

export function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-4 border border-gray-100">
      {/* Task Titel */}
      <h3 className="font-semibold text-gray-900 mb-2">
        {task.title}
      </h3>

      {/* Beschreibung (nur wenn vorhanden) */}
      {task.description && (
        <p className="text-sm text-gray-600 mb-3">
          {task.description}
        </p>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => onDelete(task.id)}
          className="text-sm text-gray-500 hover:text-red-600 transition-colors"
        >
          Löschen
        </button>
      </div>
    </div>
  );
}
