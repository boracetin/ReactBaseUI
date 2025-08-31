import axios from 'axios';

// Create axios instance with default config
const baseURL = import.meta.env.VITE_API_URL;

const apiClientNoAuth = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
    },
    timeout: 30000,
});

export { apiClientNoAuth };
