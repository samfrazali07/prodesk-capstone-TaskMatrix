import api from './api';

const projectService = {
  async getProjects() {
    const { data } = await api.get('/projects');
    return data.projects || [];
  },

  async getProjectById(id) {
    const { data } = await api.get(`/projects/${id}`);
    return data.project;
  },

  async createProject(payload) {
    const { data } = await api.post('/projects', payload);
    return data.project;
  },

  async updateProject(id, payload) {
    const { data } = await api.put(`/projects/${id}`, payload);
    return data.project;
  },

  async deleteProject(id) {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },
};

export default projectService;
