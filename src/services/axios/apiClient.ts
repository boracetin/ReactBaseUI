import { logout } from '@/stores/reducers/authSlice';
import { store } from '@/stores/store';
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
    },
    timeout: 30000, // 30 seconds
});
// Request interceptor for API calls
apiClient.interceptors.request.use(
    (request) => {
        const token = store.getState().auth.token;
        if (token && request.headers) {
            request.headers.Authorization = `Bearer ${token}`;
        }
        return request;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response interceptor for API calls
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config as AxiosRequestConfig & {
            _retry?: boolean;
        };

        // Handle 401 Unauthorized errors (token expired)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            // Logout user on auth error
            store.dispatch(logout());

            // Redirect to login page
            window.location.href = '/login';

            return Promise.reject(error);
        }

        // Handle other errors
        return Promise.reject(error);
    }
);

export { apiClient };
