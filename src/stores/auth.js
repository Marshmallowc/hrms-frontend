import { defineStore } from 'pinia';
import api from '../utils/api';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user')) || null,
        token: localStorage.getItem('token') || null,
        isAuthenticated: !!localStorage.getItem('token')
    }),

    getters: {
        currentUser: (state) => state.user,
        isAdmin: (state) => state.user?.role === 'admin',
        isManager: (state) => state.user?.role === 'manager' || state.user?.role === 'admin',
        isEmployee: (state) => state.user?.role === 'employee'
    },

    actions: {
        async login(email, password) {
            try {
                const response = await api.post('/auth/login', { email, password });
                const { token, user } = response.data;

                this.token = token;
                this.user = user;
                this.isAuthenticated = true;

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));

                return { success: true };
            } catch (error) {
                return {
                    success: false,
                    error: error.response?.data?.error || 'Login failed'
                };
            }
        },

        async register(userData) {
            try {
                await api.post('/auth/register', userData);
                return { success: true };
            } catch (error) {
                return {
                    success: false,
                    error: error.response?.data?.error || 'Registration failed'
                };
            }
        },

        async fetchCurrentUser() {
            try {
                const response = await api.get('/auth/me');
                this.user = response.data;
                localStorage.setItem('user', JSON.stringify(response.data));
            } catch (error) {
                this.logout();
            }
        },

        logout() {
            this.user = null;
            this.token = null;
            this.isAuthenticated = false;

            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }
});
