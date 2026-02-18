import axios from "axios"

const DEFAULT_API_BASE_URL = "http://localhost:5000/api"
const API_BASE_URL = import.meta.env.VITE_API_URL || DEFAULT_API_BASE_URL

const Api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})

Api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default Api