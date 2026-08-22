import { apiRequest } from './client.js';

// GET /api/recycling-requests/all
export function fetchAllRequests() {
  return apiRequest('/api/recycling-requests/all');
}

// PATCH /api/recycling-requests/:id/approve
// actualReward is optional — backend falls back to the request's estimatedReward.
export function approveRequest(id, actualReward) {
  return apiRequest(`/api/recycling-requests/${id}/approve`, {
    method: 'PATCH',
    body: JSON.stringify(
      actualReward !== undefined && actualReward !== null && actualReward !== ''
        ? { actualReward: Number(actualReward) }
        : {}
    ),
  });
}

// PATCH /api/recycling-requests/:id/reject
export function rejectRequest(id) {
  return apiRequest(`/api/recycling-requests/${id}/reject`, { method: 'PATCH' });
}
