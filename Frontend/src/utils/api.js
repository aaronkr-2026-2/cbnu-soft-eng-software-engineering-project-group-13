import { auth } from '../firebase/firebase.config'; // verify your export path in src/firebase

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function requestWithAuth(endpoint, options = {}) {
    const currentUser = auth.currentUser;
    if (!currentUser) {
        throw new Error('You must be signed in.');
    }

    const token = await currentUser.getIdToken();
    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            ...(options.headers || {}),
        },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(data.message || `Request failed (${res.status})`);
    }
    return data;
}

export const notesService = {
    getAll: () => requestWithAuth('/api/notes'),
    create: (body) => requestWithAuth('/api/notes', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) =>
        requestWithAuth(`/api/notes/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id) => requestWithAuth(`/api/notes/${id}`, { method: 'DELETE' }),
};

export const scheduleService = {
    getAll: () => requestWithAuth('/api/schedules'),
    create: (body) =>
        requestWithAuth('/api/schedules', { method: 'POST', body: JSON.stringify(body) }),
    update: (id, body) =>
        requestWithAuth(`/api/schedules/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id) => requestWithAuth(`/api/schedules/${id}`, { method: 'DELETE' }),
};
