import { Router } from 'express';
import { taskController } from '../controllers/taskController';

export const taskRouter = Router();

// GET /api/tasks
taskRouter.get('/', taskController.getAll);

// GET /api/tasks/:id
taskRouter.get('/:id', taskController.getById);

// POST /api/tasks
taskRouter.post('/', taskController.create);

// PATCH /api/tasks/:id
taskRouter.patch('/:id', taskController.update);

// DELETE /api/tasks/:id
taskRouter.delete('/:id', taskController.delete);
