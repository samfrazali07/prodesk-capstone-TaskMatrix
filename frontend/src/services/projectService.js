import api from './api';

const projectService = {
  async getProjects() {
    const { data } = await api.get('/projects');
    return data.projects || [];
  },

  async createProject(payload) {
    const { data } = await api.post('/projects', payload);
    return data.project;
  },

  async deleteProject(id) {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },
};

export default projectService;
