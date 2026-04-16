import axios from 'axios';
import { BASE_URL } from './apiPath'


const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 9001,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    }
});


// request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('token');
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        }
        return config;
    },
    (err) => {
        return Promise.reject(err)
    }
)


// response interceptors
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (err) => {
        // error handle globaly
        if (err.response) {
            if (err.response.status === 500) {
                console.error('Server error.Try again later');
            }
        }
        else if (err.code === 'ECONNABORTED') {
            console.error('Request timeout. Try again');
        }
        return Promise.reject(err);
    }
)

export default axiosInstance;