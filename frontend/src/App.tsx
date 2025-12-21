import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <TaskBoard />
    </div>
  );
}

export default App;
