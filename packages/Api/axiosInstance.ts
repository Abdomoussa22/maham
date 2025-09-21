import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

// Base URL for all API calls
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://srv792437.hstgr.cloud:8887";

// Microservice configuration
const MICROSERVICE_CONFIG = {
  auth: process.env.NEXT_PUBLIC_AUTH_ORIGIN || "http://127.0.0.1:3010",
  main: process.env.NEXT_PUBLIC_MAIN_APP_ORIGIN || "http://127.0.0.1:3000",
  boulevard: process.env.NEXT_PUBLIC_BOULEVARD_ORIGIN || "http://127.0.0.1:3005",
  dashboard: process.env.NEXT_PUBLIC_DASHBOARD_ORIGIN || "http://127.0.0.1:3001",
  hr: process.env.NEXT_PUBLIC_HR_ORIGIN || "http://127.0.0.1:3002"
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

    // Also broadcast token to other microservices via localStorage events
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'token',
      newValue: token,
      storageArea: localStorage
    }));
  }
};

export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    // Remove cookie from all domains
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax';

    // Also broadcast token removal to other microservices
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'token',
      newValue: null,
      storageArea: localStorage
    }));
  }
};

// Microservice navigation helper
const getCurrentService = (): 'auth' | 'main' | 'boulevard' | 'dashboard' | 'hr' | 'unknown' => {
  if (typeof window === 'undefined') return 'unknown';

  const { hostname, port } = window.location;
  const currentOrigin = `${window.location.protocol}//${hostname}:${port}`;

  if (currentOrigin === MICROSERVICE_CONFIG.auth) return 'auth';
  if (currentOrigin === MICROSERVICE_CONFIG.main) return 'main';
  if (currentOrigin === MICROSERVICE_CONFIG.boulevard) return 'boulevard';
  if (currentOrigin === MICROSERVICE_CONFIG.dashboard) return 'dashboard';
  if (currentOrigin === MICROSERVICE_CONFIG.hr) return 'hr';

  return 'unknown';
};

const redirectToLogin = () => {
  if (typeof window === 'undefined') return;

  const currentService = getCurrentService();
  const currentUrl = window.location.href;

  console.log(`[${currentService.toUpperCase()} SERVICE] Redirecting to login...`);

  // Broadcast logout event to all tabs/services before redirect
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'auth_redirect',
    newValue: JSON.stringify({
      timestamp: Date.now(),
      fromService: currentService,
      returnUrl: currentUrl
    }),
    storageArea: localStorage
  }));

  // If we're already on auth service, just go to login page
  if (currentService === 'auth') {
    window.location.href = '/login';
    return;
  }

  // Otherwise redirect to auth service with return URL
  const authLoginUrl = new URL('/login', MICROSERVICE_CONFIG.auth);
  if (currentService !== 'unknown') {
    authLoginUrl.searchParams.set('returnUrl', currentUrl);
    authLoginUrl.searchParams.set('fromService', currentService);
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

    // Broadcast user info update to other microservices
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'userInfo',
      newValue: JSON.stringify(userInfo),
      storageArea: localStorage
    }));
  }
};

export const removeUserInfo = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('userInfo');

    // Broadcast user info removal to other microservices
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'userInfo',
      newValue: null,
      storageArea: localStorage
    }));
  }
};

// Handle successful login redirect back to originating service
export const handleLoginSuccess = (token: string, userInfo?: any) => {
  if (typeof window === 'undefined') return;

  // Set token and user info
  setToken(token);
  if (userInfo) {
    setUserInfo(userInfo);
  }

  // Broadcast successful login to all tabs/services
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'auth_success',
    newValue: JSON.stringify({
      timestamp: Date.now(),
      token: !!token,
      hasUserInfo: !!userInfo
    }),
    storageArea: localStorage
  }));

  // Check if we need to redirect back to the originating service
  const urlParams = new URLSearchParams(window.location.search);
  const returnUrl = urlParams.get('returnUrl');
  const fromService = urlParams.get('fromService');

  if (returnUrl) {
    console.log(`[AUTH SERVICE] Redirecting back to ${fromService || 'originating'} service:`, returnUrl);

    // Add a small delay to ensure token is properly set across all services
    setTimeout(() => {
      window.location.href = returnUrl;
    }, 100);
  } else {
    // No return URL, redirect to main app or current service home
    const currentService = getCurrentService();
    if (currentService === 'auth') {
      // Redirect to main app if we're on auth service
      window.location.href = MICROSERVICE_CONFIG.main;
    }
  }
};

// Token validation utility
export const validateToken = async (): Promise<{ isValid: boolean; userInfo?: any }> => {
  const token = getToken();

  if (!token) {
    return { isValid: false };
  }

  try {
    // Test token validity by making a simple API call
    const response = await api.get('/getInfo');

    if (response && response.data && response.data.user) {
      const userInfo = {
        userId: response.data.user.userId || 0,
        userName: response.data.user.userName || "",
        nickName: response.data.user.nickName || "",
        avatar: response.data.user.avatar || "",
        roles: response.data.roles && response.data.roles.length > 0 ? response.data.roles : ["ROLE_DEFAULT"],
        permissions: response.data.permissions || [],
        deptId: response.data.user.deptId || 0,
        companyID: response.data.user.companyID || 0,
        branchID: response.data.user.branchID || 0,
      };

      setUserInfo(userInfo);
      return { isValid: true, userInfo };
    }

    return { isValid: false };
  } catch (error) {
    console.warn('[TOKEN VALIDATION] Token validation failed:', error);
    return { isValid: false };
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
    console.log(token);
    

    // Enhanced logging for debugging across services
    // console.log(`[${currentService.toUpperCase()} SERVICE] API Request:`, {
    //   url: config.url,
    //   method: config.method?.toUpperCase(),
    //   hasToken: !!token,
    //   hasUserInfo: !!userInfo
    // });

    if (getToken()) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${getToken()}`;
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
    const currentService = getCurrentService();

    if (res.status !== 200) {
      console.error(`[${currentService.toUpperCase()} SERVICE] Network error - Status:`, res.status);
      return Promise.reject(new Error(`Network error: ${res.status}`));
    }

    const { code, msg } = res.data || {};

    // Enhanced logging for debugging
    console.log(`[${currentService.toUpperCase()} SERVICE] API Response:`, {
      url: res.config?.url,
      status: res.status,
      code,
      hasRefreshToken: !!res.headers['x-refresh-token']
    });

    // Handle binary data
    if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
      return res;
    }

    // Handle token refresh
    const refreshToken = res.headers['x-refresh-token'];
    if (refreshToken) {
      console.log(`[${currentService.toUpperCase()} SERVICE] Token refreshed`);
      setToken(refreshToken);
    }

    // Handle authentication errors
    if (code === 401) {
      console.warn(`[${currentService.toUpperCase()} SERVICE] Authentication failed - redirecting to login`);
      // removeToken();
      // removeUserInfo();
      // redirectToLogin();
      return Promise.reject(new Error('Session expired, please login again'));
    }

    // Handle other error codes
    if ([0, 1, 110, 101, 403, 500, 429].includes(code)) {
      console.error(`[${currentService.toUpperCase()} SERVICE] API Error:`, { code, msg });
      return Promise.reject(res.data);
    }

    return res.data;
  },
  (error) => {
    const currentService = getCurrentService();
    console.error(`[${currentService.toUpperCase()} SERVICE] Response error:`, error);

    let message = error.message;
    const { response } = error;

    if (response?.status === 404) {
      message = 'API endpoint not found (404)';
    } else if (response?.status === 403) {
      console.warn(`[${currentService.toUpperCase()} SERVICE] Access forbidden - redirecting to login`);
      // removeToken();
      // removeUserInfo();
      // redirectToLogin();
      message = 'Access forbidden (403)';
    } else if (response?.status === 401) {
      console.warn(`[${currentService.toUpperCase()} SERVICE] Unauthorized - redirecting to login`);
      // removeToken();
      // removeUserInfo();
      // redirectToLogin();
      message = 'Unauthorized access (401)';
    } else if (message === 'Network Error') {
      message = `[${currentService}] Backend API connection error`;
    } else if (message.includes('timeout')) {
      message = `[${currentService}] API request timeout`;
    } else if (message.includes('code 429')) {
      message = 'Too many requests - please try again later';
    }

    // Enhanced error object with service context
    return Promise.reject({
      code: response?.status || 500,
      msg: message,
      service: currentService,
      originalError: error
    });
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
