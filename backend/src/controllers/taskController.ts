import { Request, Response } from 'express';
import { taskModel } from '../models/taskModel';
import { CreateTaskDTO, UpdateTaskDTO } from '../types/types';

export const taskController = {
  // GET /api/tasks
  getAll: (_req: Request, res: Response) => {
    const allTasks = taskModel.getAll();
    res.status(200).json(allTasks);
  },

  // GET /api/tasks/:id
  getById: (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const task = taskModel.getById(id);

    if (!task) {
      return res.status(404).json({ error: `Task mit id ${id} nicht gefunden` });
    }

    res.status(200).json(task);
  },

  // POST /api/tasks
  create: (req: Request<{}, {}, CreateTaskDTO>, res: Response) => {
    const taskData: CreateTaskDTO = req.body;

    // Validierung
    if (!taskData.title || taskData.title.trim().length === 0) {
      return res.status(400).json({ error: 'Titel ist erforderlich' });
    }

    const newTask = taskModel.create(taskData);
    res.status(201).json(newTask);
  },

  // PATCH /api/tasks/:id
  update: (req: Request<{ id: string }, {}, UpdateTaskDTO>, res: Response) => {
    const { id } = req.params;
    const updateData: UpdateTaskDTO = req.body;

    // Validierung
    if (!updateData.status || updateData.status.trim().length === 0) {
      return res.status(400).json({ error: 'Status ist erforderlich' });
    }

    const updatedTask = taskModel.update(id, updateData);

    if (!updatedTask) {
      return res.status(404).json({ error: `Task mit id ${id} nicht gefunden` });
    }

    res.status(200).json(updatedTask);
  },

  // DELETE /api/tasks/:id
  delete: (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const success = taskModel.delete(id);

    if (!success) {
      return res.status(404).json({ error: `Task mit id ${id} nicht gefunden` });
    }

    res.status(204).send();
  },
};
