import axios, { type AxiosInstance } from 'axios';

const instance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
});
export default instance;
