import axios from 'axios';
import { getAuthorizationToken } from '../services/oneMapAuth';

const service = axios.create({
    baseURL: 'https://www.onemap.gov.sg/api',
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 60 * 1000
});

service.interceptors.request.use(async (config: any): Promise<any> => {
    const token = await getAuthorizationToken();
    config.headers['Authorization'] = `Bearer ${token}`;
    return config;
}, (error: any) => {
    Promise.reject(error);
});

export default service;