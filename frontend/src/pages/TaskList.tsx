import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { taskService } from '../services/api';
import type { Task } from '../types/task';
import TaskCard from '../components/TaskCard';

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      alert('Failed to delete task');
      console.error(err);
    }
  };

  const handleToggle = async (task: Task) => {
    try {
      const updated = await taskService.patchTask(task.id, {
        completed: !task.completed,
      });
      setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
    } catch (err) {
      alert('Failed to update task');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">All Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage and track your tasks
          </p>
        </div>
        <button
          onClick={() => navigate('/tasks/create')}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          New Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <p className="text-gray-500 dark:text-gray-400 text-lg">No tasks yet</p>
          <button
            onClick={() => navigate('/tasks/create')}
            className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
          >
            Create your first task
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(task) => navigate(`/tasks/edit/${task.id}`)}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
