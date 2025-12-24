import AsyncStorage from '@react-native-async-storage/async-storage';

// API Base URL - Change this to your backend server URL
// For local development with Android emulator: 10.0.2.2
// For iOS simulator: localhost
// For physical device: use your computer's IP address
const API_BASE_URL = 'http://192.168.1.9:5000/api';

// Create a simple API client
const apiClient = {
    token: null,

    // Set authorization token
    setToken(token) {
        this.token = token;
    },

    // Clear token
    clearToken() {
        this.token = null;
    },

    // Get headers
    getHeaders(isFormData = false) {
        const headers = {};

        if (!isFormData) {
            headers['Content-Type'] = 'application/json';
        }

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        return headers;
    },

    // Generic request method
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const isFormData = options.body instanceof FormData;

        const config = {
            ...options,
            headers: this.getHeaders(isFormData),
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // HTTP methods
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    },

    post(endpoint, body) {
        const isFormData = body instanceof FormData;
        return this.request(endpoint, {
            method: 'POST',
            body: isFormData ? body : JSON.stringify(body),
        });
    },

    put(endpoint, body) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body),
        });
    },

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    },
};

// Auth API endpoints
export const authAPI = {
    register: (data) => apiClient.post('/auth/register', data),
    login: (data) => apiClient.post('/auth/login', data),
    getMe: () => apiClient.get('/auth/me'),
};

// Issues API endpoints
export const issuesAPI = {
    getMyIssues: (filters = {}) => {
        const params = new URLSearchParams(filters).toString();
        return apiClient.get(`/issues/my${params ? `?${params}` : ''}`);
    },
    getAllIssues: (filters = {}) => {
        const params = new URLSearchParams(filters).toString();
        return apiClient.get(`/issues${params ? `?${params}` : ''}`);
    },
    getIssueById: (id) => apiClient.get(`/issues/${id}`),
    createIssue: (formData) => apiClient.post('/issues', formData),
    updateStatus: (id, status) => apiClient.put(`/issues/${id}/status`, { status }),
    addRemarks: (id, remarks) => apiClient.put(`/issues/${id}/remarks`, { remarks }),
    getStats: () => apiClient.get('/issues/stats'),
};

// Token storage helpers
export const tokenStorage = {
    async save(token) {
        await AsyncStorage.setItem('token', token);
        apiClient.setToken(token);
    },

    async get() {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            apiClient.setToken(token);
        }
        return token;
    },

    async remove() {
        await AsyncStorage.removeItem('token');
        apiClient.clearToken();
    },
};

// User storage helpers
export const userStorage = {
    async save(user) {
        await AsyncStorage.setItem('user', JSON.stringify(user));
    },

    async get() {
        const user = await AsyncStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    async remove() {
        await AsyncStorage.removeItem('user');
    },
};

export default apiClient;
