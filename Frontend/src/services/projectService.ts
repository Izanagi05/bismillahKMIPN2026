import apiClient from './api/client';
import { ENDPOINTS } from './api/endpoints';
import type { Project, ProjectFormPayload } from '../types/project';

export const projectService = {
  getAll(): Promise<Project[]> {
    return apiClient.get<Project[]>(ENDPOINTS.PROJECTS);
  },

  getById(id: number | string): Promise<Project> {
    return apiClient.get<Project>(ENDPOINTS.PROJECT(id));
  },

  create(payload: ProjectFormPayload): Promise<Project> {
    return apiClient.post<Project>(ENDPOINTS.PROJECTS, payload);
  },

  update(id: number | string, payload: Partial<ProjectFormPayload>): Promise<Project> {
    return apiClient.put<Project>(ENDPOINTS.PROJECT(id), payload);
  },

  delete(id: number | string): Promise<void> {
    return apiClient.delete<void>(ENDPOINTS.PROJECT(id));
  },
};

export default projectService;
