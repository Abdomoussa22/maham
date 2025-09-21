import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

// Base URL for all API calls
const BASE_URL = "http://srv792437.hstgr.cloud:8887";

// Token management functions
export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export const setToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
    // Also set as cookie for middleware
    document.cookie = `auth-token=${token}; path=/; max-age=${7 * 24 * 60 * 60}`; // 7 days
  }
};

export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    // Also remove cookie
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
  }
};

// User info management
export const getUserInfo = () => {
  if (typeof window !== 'undefined') {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  }
  return null;
};

export const setUserInfo = (userInfo: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
  }
};

export const removeUserInfo = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('userInfo');
  }
};

// Utility function to remove empty query nodes
const delEmptyQueryNodes = (data: any): any => {
  if (!data) return data;
  if (typeof data !== 'object') return data;

  const result = Array.isArray(data) ? [] : {};

  for (const key in data) {
    if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
      if (typeof data[key] === 'object') {
        const cleaned = delEmptyQueryNodes(data[key]);
        if (Object.keys(cleaned).length > 0) {
          (result as any)[key] = cleaned;
        }
      } else {
        (result as any)[key] = data[key];
      }
    }
  }

  return result;
};

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 300000,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    const userInfo = getUserInfo();

    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
      if (userInfo) {
        config.headers['userid'] = userInfo.userId?.toString() || '';
        config.headers['userName'] = encodeURIComponent(userInfo.userName || '');
      }
    }

    const method = config?.method || 'get';
    const header = config?.headers['Content-Type'] ?? '';

    if ((method.toLowerCase() === 'post' || method.toLowerCase() === 'put') && header !== 'multipart/form-data') {
      config.data = delEmptyQueryNodes(config.data);
    }

    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (res: AxiosResponse) => {
    if (res.status !== 200) {
      return Promise.reject(new Error('Network error'));
    }

    const { code, msg } = res.data || {};

    // Handle binary data
    if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
      return res;
    }

    // Handle token refresh
    const refreshToken = res.headers['x-refresh-token'];
    if (refreshToken) {
      setToken(refreshToken);
    }

    // Handle authentication errors
    if (code === 401) {
      removeToken();
      removeUserInfo();

      // Redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }

      return Promise.reject(new Error('Session expired, please login again'));
    }

    // Handle other error codes
    if ([0, 1, 110, 101, 403, 500, 429].includes(code)) {
      return Promise.reject(res.data);
    }

    return res.data;
  },
  (error) => {
    console.error('Response error:', error);

    let message = error.message;
    const { response } = error;

    if (response?.status === 404) {
      message = 'API endpoint not found (404)';
    } else if (response?.status === 403) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      message = 'Access forbidden (403)';
    } else if (message === 'Network Error') {
      message = 'Backend API connection error';
    } else if (message.includes('timeout')) {
      message = 'System API request timeout';
    } else if (message.includes('code 429')) {
      message = 'Requests too frequent, please try again later';
    }

    return Promise.reject({ code: 500, msg: message });
  }
);

// HTTP method functions
export const get = (url: string, params?: any): Promise<any> => {
  return new Promise((resolve, reject) => {
    api.get(url, { params })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  });
};

export const post = (url: string, data?: any, config?: AxiosRequestConfig): Promise<any> => {
  return new Promise((resolve, reject) => {
    api.post(url, data, config)
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  });
};

export const put = (url: string, data?: any, config?: AxiosRequestConfig): Promise<any> => {
  return new Promise((resolve, reject) => {
    api.put(url, data, config)
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  });
};

export const del = (url: string, params?: any): Promise<any> => {
  return new Promise((resolve, reject) => {
    api.delete(url, { params })
      .then((res) => resolve(res))
      .catch((err) => reject(err));
  });
};

export default api;
