import api from './axiosInstance';

// Re-export auth functions
export * from './auth';

// Re-export token distribution functions
export {
  distributeTokenToAllServices,
  handleLoginSuccess,
  setToken,
  setUserInfo,
  getToken,
  getUserInfo,
  initializeCrossServiceTokenSync
} from './axiosInstance';

// Legacy exports for backward compatibility
export const generateQrcode = async (params?: any) => {
  const { data } = await api.get('/captchaImage', { params });
  return data;
};

export const loginApi = async (payload: any) => {
  const { data } = await api.post('/login', payload);
  console.log(data);
  return data;
};

export { api };
