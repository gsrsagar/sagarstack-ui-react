import apiClient from './client';

export const authApi = {
  login: (data) => apiClient.post('/api/v1/auth/login', data),
  register: (data) => apiClient.post('/api/v1/auth/register', data),
  refresh: (refreshToken) => apiClient.post('/api/v1/auth/refresh', { refreshToken }),
  logout: () => apiClient.post('/api/v1/auth/logout'),
};

export const coursesApi = {
  getAll: () => apiClient.get('/api/v1/courses'),
  getById: (id) => apiClient.get(`/api/v1/courses/${id}`),
  getMyCourses: () => apiClient.get('/api/v1/courses/my'),
  create: (data) => apiClient.post('/api/v1/courses', data),
  update: (id, data) => apiClient.put(`/api/v1/courses/${id}`, data),
  delete: (id) => apiClient.delete(`/api/v1/courses/${id}`),
  enroll: (id) => apiClient.post(`/api/v1/courses/${id}/enroll`),
  assign: (courseId, studentId) => apiClient.post(`/api/v1/courses/${courseId}/assign`, { studentId }),
  unassign: (courseId, studentId) => apiClient.delete(`/api/v1/courses/${courseId}/assign/${studentId}`),

  // Subjects
  addSubject: (courseId, data) => apiClient.post(`/api/v1/courses/${courseId}/subjects`, data),
  deleteSubject: (subjectId) => apiClient.delete(`/api/v1/courses/subjects/${subjectId}`),

  // Modules
  addModule: (subjectId, data) => apiClient.post(`/api/v1/courses/subjects/${subjectId}/modules`, data),
  deleteModule: (moduleId) => apiClient.delete(`/api/v1/courses/modules/${moduleId}`),
  updateModuleStatus: (moduleId, status) =>
    apiClient.patch(`/api/v1/courses/modules/${moduleId}/status`, { status }),

  // Topics
  addTopic: (moduleId, data) => apiClient.post(`/api/v1/courses/modules/${moduleId}/topics`, data),
  deleteTopic: (topicId) => apiClient.delete(`/api/v1/courses/topics/${topicId}`),
  reorderTopics: (moduleId, items) =>
    apiClient.put(`/api/v1/courses/modules/${moduleId}/topics/reorder`, { items }),

  // Links
  addLink: (moduleId, data) => apiClient.post(`/api/v1/courses/modules/${moduleId}/links`, data),
  deleteLink: (linkId) => apiClient.delete(`/api/v1/courses/links/${linkId}`),
};

export const appsApi = {
  getAll: () => apiClient.get('/api/v1/apps'),
  create: (data) => apiClient.post('/api/v1/apps', data),
  update: (id, data) => apiClient.put(`/api/v1/apps/${id}`, data),
  delete: (id) => apiClient.delete(`/api/v1/apps/${id}`),
};

export const eventsApi = {
  getAll: () => apiClient.get('/api/v1/events'),
  register: (id) => apiClient.post(`/api/v1/events/${id}/register`),
};

export const mentorshipApi = {
  getMentors: () => apiClient.get('/api/v1/mentorship/mentors'),
  book: (data) => apiClient.post('/api/v1/mentorship/bookings', data),
};

export const membershipsApi = {
  getPlans: () => apiClient.get('/api/v1/memberships/plans'),
  subscribe: (data) => apiClient.post('/api/v1/memberships/subscribe', data),
};

export const coreApi = {
  submitContact: (data) => apiClient.post('/api/v1/core/contact', data),
  getPage: (slug) => apiClient.get(`/api/v1/core/pages/${slug}`),
  getNavigation: () => apiClient.get('/api/v1/core/navigation'),
  getHealthNodes: () => apiClient.get('/api/v1/core/health/nodes'),
};
