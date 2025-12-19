import { createAxiosInstance } from './Axios';
import BaseUrls from './BaseUrls';
import axios from 'axios';

export const mainAxiosInstance = createAxiosInstance(BaseUrls.main);
export const authAxiosInstance = axios.create({baseURL: BaseUrls.main});

