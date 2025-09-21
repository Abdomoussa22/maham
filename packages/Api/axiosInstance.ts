import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

// Base URL for all API calls
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://srv792437.hstgr.cloud:8887";

// Microservice configuration
const MICROSERVICE_CONFIG = {
  auth: process.env.NEXT_PUBLIC_AUTH_ORIGIN || "http://127.0.0.1:3010",
  main: process.env.NEXT_PUBLIC_MAIN_APP_ORIGIN || "http://127.0.0.1:3000"
};

// Token management functions
export const getToken = (): string | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return localStorage.getItem('token');
  } catch (error) {
    console.error('Error getting token from localStorage:', error);
    return null;
  }
};

export const setToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
    // Set cookie for all domains (main app and microservices)
    const cookieOptions = `auth-token=${token}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
    document.cookie = cookieOptions;
  }
};

export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    // Remove cookie from all domains
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax';
  }
};

// Microservice navigation helper
const getCurrentService = (): 'auth' | 'main' | 'unknown' => {
  if (typeof window === 'undefined') return 'unknown';

  const { hostname, port } = window.location;
  const currentOrigin = `${window.location.protocol}//${hostname}:${port}`;

  if (currentOrigin === MICROSERVICE_CONFIG.auth) return 'auth';
  if (currentOrigin === MICROSERVICE_CONFIG.main) return 'main';

  return 'unknown';
};

const redirectToLogin = () => {
  if (typeof window === 'undefined') return;

  const currentService = getCurrentService();
  const currentUrl = window.location.href;

  // If we're already on auth service, just go to login page
  if (currentService === 'auth') {
    window.location.href = '/login';
    return;
  }

  // Otherwise redirect to auth service with return URL
  const authLoginUrl = new URL('/login', MICROSERVICE_CONFIG.auth);
  if (currentService === 'main') {
    authLoginUrl.searchParams.set('returnUrl', currentUrl);
  }

  window.location.href = authLoginUrl.toString();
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
    const currentService = getCurrentService();
    const token = getToken();
    const userInfo = getUserInfo();

    // Enhanced logging for debugging across services
    console.log(`[${currentService.toUpperCase()} SERVICE] API Request:`, {
      url: config.url,
      method: config.method?.toUpperCase(),
      hasToken: !!token,
      hasUserInfo: !!userInfo
    });

    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
      config.headers['X-Service-Origin'] = currentService; // Track which service made the request

      if (userInfo) {
        config.headers['userid'] = userInfo.userId?.toString() || '';
        config.headers['userName'] = encodeURIComponent(userInfo.userName || '');
      }
    }

    const method = config?.method || 'get';
    const contentType = config?.headers['Content-Type'] ?? '';

    if ((method.toLowerCase() === 'post' || method.toLowerCase() === 'put') &&
        contentType !== 'multipart/form-data') {
      config.data = delEmptyQueryNodes(config.data);
    }

    return config;
  },
  (error) => {
    const currentService = getCurrentService();
    console.error(`[${currentService.toUpperCase()} SERVICE] Request error:`, error);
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

      // Redirect to appropriate login page based on current service
      redirectToLogin();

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
      removeToken();
      removeUserInfo();
      redirectToLogin();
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
