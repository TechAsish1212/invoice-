export const BASE_URL = 'http://localhost:9001';

export const API_PATHS = {
    AUTH: {
        REGISTER: '/api/v1/user/register', // register 
        LOGIN: '/api/v1/user/login', // login register user
        GET_PROFILE: '/api/v1/user/me', // GET authentication user details
        UPDATE_PROFILE: '/api/v1/user/me' //updates profile details (PUT)
    },

    INVOICE: {
        CREATE: '/api/v1/invoice/create',
        GET_ALL_INVOICE: '/api/v1/invoice/',
        GET_INVOICE_BY_ID: (id) => `/api/v1/invoice/${id}`,
        UPDATE_INVOICE: (id) => `/api/v1/invoice/${id}`,
        DELETE_INVOICE: (id) => `/api/v1/invoice/${id}`,
    },
}