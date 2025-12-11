import axios from 'axios';
import type { Task, Stats, CreateTaskData } from '../types/task';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    const response = await api.get('/tasks/');
    return response.data;
  },

  getTask: async (id: number): Promise<Task> => {
    const response = await api.get(`/tasks/${id}/`);
    return response.data;
  },

  createTask: async (data: CreateTaskData): Promise<Task> => {
    const response = await api.post('/tasks/', data);
    return response.data;
  },

  updateTask: async (id: number, data: Partial<CreateTaskData>): Promise<Task> => {
    const response = await api.put(`/tasks/${id}/`, data);
    return response.data;
  },

  patchTask: async (id: number, data: Partial<CreateTaskData>): Promise<Task> => {
    const response = await api.patch(`/tasks/${id}/`, data);
    return response.data;
  },

  deleteTask: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}/`);
  },

  getStats: async (): Promise<Stats> => {
    const response = await api.get('/stats/');
    return response.data;
  },
};
