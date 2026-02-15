import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth endpoints
export const authAPI = {
    register: (email: string, password: string, username: string) =>
        api.post('/auth/register', { email, password, username }),
    login: (email: string, password: string) =>
        api.post('/auth/login', { email, password }),
    getProfile: () => api.get('/auth/profile'),
};

// Bot endpoints
export const botAPI = {
    getConfig: () => api.get('/bot/config'),
    updateConfig: (config: any) => api.put('/bot/config', config),
    start: () => api.post('/bot/start'),
    stop: () => api.post('/bot/stop'),
    getStatus: () => api.get('/bot/status'),
};

// Trade endpoints
export const tradeAPI = {
    getTrades: (params?: any) => api.get('/trades', { params }),
    getStats: () => api.get('/trades/stats'),
    getTradeById: (id: string) => api.get(`/trades/${id}`),
};

// Position endpoints
export const positionAPI = {
    getPositions: (params?: any) => api.get('/positions', { params }),
    getPositionById: (id: string) => api.get(`/positions/${id}`),
    closePosition: (id: string) => api.post(`/positions/${id}/close`),
};

export default api;
