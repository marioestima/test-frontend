export const API_URLS = {
    AUTH: 'http://localhost:8000/api',
    PRODUCT: 'http://localhost:8001/api',
} as const;

export const endpoints = {
     
    auth: {
        login: '/auth/login',
        register: '/auth/register',
        me: '/auth/me',
        logout: '/auth/logout',
        refresh: '/auth/refresh',
    },

    user: {
        count: '/users/count',
    },

    admin: {
        listUsers: '/admin/users',
        countUsers: '/admin/users/count',
    },

    products: {
        list: '/products',
        create: '/products',
        update: (id: string | number) => `/products/${id}` as const,
        delete: (id: string | number) => `/products/${id}` as const,
    }
} as const;