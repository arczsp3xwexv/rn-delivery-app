import axios from 'axios';
import config from './config';

export const api = axios.create({ baseURL: config.apiBase, timeout: 15000 });

export const listDeliveries = (courierId) => api.get(`/couriers/${courierId}/deliveries`);
