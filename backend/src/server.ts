import cors from 'cors';
import express from 'express';
import { taskRouter } from './routes/taskRoutes';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'Todo API läuft',
    endpoints: {
      tasks: '/api/tasks',
    },
  });
});

// Task Routes einbinden
app.use('/api/tasks', taskRouter);

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
