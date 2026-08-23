import { apiRequest } from './client.js';

// GET /api/facilities/all — every facility, any status.
export function fetchAllFacilities() {
  return apiRequest('/api/facilities/all');
}

// PATCH /api/facilities/:id/approve
export function approveFacility(id) {
  return apiRequest(`/api/facilities/${id}/approve`, { method: 'PATCH' });
}

// PATCH /api/facilities/:id/reject
export function rejectFacility(id) {
  return apiRequest(`/api/facilities/${id}/reject`, { method: 'PATCH' });
}
