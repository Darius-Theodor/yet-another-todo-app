import cors from 'cors';
import express from 'express';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

app.get('/api/greet', (req, res) => {
  const test = { message: 'Hier ist die Zeit', timeStamp: Date.now() };
  res.status(200).json(test);
});

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Backend läuft', routes: ['/api/greet'] });
  res.send('Einfacher Text');
  res.send('<h1>HTML</h1>');
});

app.get('/users/:userId', (req, res) => {
  const id = req.params.userId;
  res.json({ userId: id });
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
