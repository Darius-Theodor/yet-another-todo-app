import type { TaskCardProps } from '../types';

export function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 p-4 border border-gray-300">
      {/* Task Titel */}
      <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>

      {/* Beschreibung (nur wenn vorhanden) */}
      {task.description && <p className="text-sm text-gray-600 mb-3">{task.description}</p>}

      {/* Action Buttons */}
      <div className="flex items-center justify-between flex-wrap gap-2 pt-3 mt-2 border-t border-gray-100">
        {/* Status Change Buttons */}
        <div className="flex gap-2">
          {task.status !== 'todo' && (
            <button
              onClick={() => onStatusChange(task.id, 'todo')}
              className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
              title="Zurück zu To Do"
            >
              To Do
            </button>
          )}

          {task.status !== 'inprogress' && (
            <button
              onClick={() => onStatusChange(task.id, 'inprogress')}
              className="text-xs px-3 py-1 bg-amber-100 text-amber-700 rounded hover:bg-amber-200 transition-colors"
              title="In Progress setzen"
            >
              Progress
            </button>
          )}

          {task.status !== 'done' && (
            <button
              onClick={() => onStatusChange(task.id, 'done')}
              className="text-xs px-3 py-1 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200 transition-colors"
              title="Als erledigt markieren"
            >
              Done
            </button>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs px-3 py-1 text-red-600 border border-red-200 rounded hover:bg-red-50 hover:scale-105 active:scale-95 transition-all"
          title="Löschen"
        >
          Löschen
        </button>
      </div>
    </div>
  );
}
