import cors from 'cors';
import express from 'express';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Root-Route
app.get('/', (req, res) => {
  res.send('Backend is running! Try <a href="/api/hello">/api/hello</a>');
});

// Test-Route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Backend!' });
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});