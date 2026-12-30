import api from './api';

const taskService = {
  async getTasks(projectId) {
    const params = projectId ? { projectId } : undefined;
    const { data } = await api.get('/tasks', { params });
    return data.tasks || [];
  },

  async getTaskById(id) {
    const { data } = await api.get(`/tasks/${id}`);
    return data.task;
  },

  async createTask(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.task;
  },

  async updateTask(id, payload) {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data.task;
  },

  async deleteTask(id) {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },
};

export default taskService;
