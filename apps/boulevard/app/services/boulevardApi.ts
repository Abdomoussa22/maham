import apiClient from './api';
import {
  BlvBoulevardSeason,
  BlvBoulevardSeasonZone,
  BlvBoulevardShop,
  BlvBoulevardShopCategory,
  BlvBoulevardShopStatus,
  CreateSeasonRequest,
  CreateZoneRequest,
  CreateShopRequest,
  CreateCategoryRequest,
  CreateStatusRequest,
  PaginatedResponse,
  ApiResponse
} from '../types/api';

export const boulevardApi = {
  seasons: {
    getAll: (params?: {
      Name?: string;
      BeginStartDate?: string;
      EndStartDate?: string;
      BeginEndDate?: string;
      EndEndDate?: string;
      PageNum?: number;
      PageSize?: number;
      Sort?: string;
      SortType?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
          }
        });
      }
      const query = queryParams.toString();
      return apiClient.get<PaginatedResponse<BlvBoulevardSeason>>(
        `/boulevard/BlvBoulevardSeasons/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      apiClient.get<BlvBoulevardSeason>(`/boulevard/BlvBoulevardSeasons/${id}`),

    create: (data: CreateSeasonRequest) =>
      apiClient.post<BlvBoulevardSeason>('/boulevard/BlvBoulevardSeasons', data),

    update: (data: CreateSeasonRequest & { id: number }) =>
      apiClient.put<BlvBoulevardSeason>('/boulevard/BlvBoulevardSeasons', data),

    delete: (ids: number[]) =>
      apiClient.post(`/boulevard/BlvBoulevardSeasons/delete/${ids.join(',')}`),

    export: () =>
      apiClient.get('/boulevard/BlvBoulevardSeasons/export'),

    clean: () =>
      apiClient.post('/boulevard/BlvBoulevardSeasons/clean'),

    importData: (file: FormData) =>
      apiClient.post('/boulevard/BlvBoulevardSeasons/importData', file),

    importTemplate: () =>
      apiClient.get('/boulevard/BlvBoulevardSeasons/importTemplate'),
  },

  zones: {
    getAll: (params?: {
      Name?: string;
      PageNum?: number;
      PageSize?: number;
      Sort?: string;
      SortType?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
          }
        });
      }
      const query = queryParams.toString();
      return apiClient.get<PaginatedResponse<BlvBoulevardSeasonZone>>(
        `/boulevard/BlvBoulevardSeasonZones/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      apiClient.get<BlvBoulevardSeasonZone>(`/boulevard/BlvBoulevardSeasonZones/${id}`),

    create: (data: CreateZoneRequest) =>
      apiClient.post<BlvBoulevardSeasonZone>('/boulevard/BlvBoulevardSeasonZones', data),

    update: (data: CreateZoneRequest & { id: number }) =>
      apiClient.put<BlvBoulevardSeasonZone>('/boulevard/BlvBoulevardSeasonZones', data),

    delete: (ids: number[]) =>
      apiClient.post(`/boulevard/BlvBoulevardSeasonZones/delete/${ids.join(',')}`),

    export: () =>
      apiClient.get('/boulevard/BlvBoulevardSeasonZones/export'),

    clean: () =>
      apiClient.post('/boulevard/BlvBoulevardSeasonZones/clean'),

    importData: (file: FormData) =>
      apiClient.post('/boulevard/BlvBoulevardSeasonZones/importData', file),

    importTemplate: () =>
      apiClient.get('/boulevard/BlvBoulevardSeasonZones/importTemplate'),
  },

  shops: {
    getAll: (params?: {
      Name?: string;
      ZoneId?: number;
      ShopStatus?: number;
      ShopCategory?: number;
      ShopArea?: number;
      MeterPrice?: number;
      TotalPrice?: number;
      PageNum?: number;
      PageSize?: number;
      Sort?: string;
      SortType?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
          }
        });
      }
      const query = queryParams.toString();
      return apiClient.get<PaginatedResponse<BlvBoulevardShop>>(
        `/boulevard/BlvBoulevardShops/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      apiClient.get<BlvBoulevardShop>(`/boulevard/BlvBoulevardShops/${id}`),

    create: (data: CreateShopRequest) =>
      apiClient.post<BlvBoulevardShop>('/boulevard/BlvBoulevardShops', data),

    update: (data: CreateShopRequest & { id: number }) =>
      apiClient.put<BlvBoulevardShop>('/boulevard/BlvBoulevardShops', data),

    delete: (ids: number[]) =>
      apiClient.post(`/boulevard/BlvBoulevardShops/delete/${ids.join(',')}`),

    export: () =>
      apiClient.get('/boulevard/BlvBoulevardShops/export'),

    clean: () =>
      apiClient.post('/boulevard/BlvBoulevardShops/clean'),

    importData: (file: FormData) =>
      apiClient.post('/boulevard/BlvBoulevardShops/importData', file),

    importTemplate: () =>
      apiClient.get('/boulevard/BlvBoulevardShops/importTemplate'),
  },

  categories: {
    getAll: (params?: {
      Name?: string;
      PageNum?: number;
      PageSize?: number;
      Sort?: string;
      SortType?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
          }
        });
      }
      const query = queryParams.toString();
      return apiClient.get<PaginatedResponse<BlvBoulevardShopCategory>>(
        `/boulevard/BlvBoulevardShopCategory/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      apiClient.get<BlvBoulevardShopCategory>(`/boulevard/BlvBoulevardShopCategory/${id}`),

    create: (data: CreateCategoryRequest) =>
      apiClient.post<BlvBoulevardShopCategory>('/boulevard/BlvBoulevardShopCategory', data),

    update: (data: CreateCategoryRequest & { id: number }) =>
      apiClient.put<BlvBoulevardShopCategory>('/boulevard/BlvBoulevardShopCategory', data),

    delete: (ids: number[]) =>
      apiClient.post(`/boulevard/BlvBoulevardShopCategory/delete/${ids.join(',')}`),

    export: () =>
      apiClient.get('/boulevard/BlvBoulevardShopCategory/export'),

    clean: () =>
      apiClient.post('/boulevard/BlvBoulevardShopCategory/clean'),

    importData: (file: FormData) =>
      apiClient.post('/boulevard/BlvBoulevardShopCategory/importData', file),

    importTemplate: () =>
      apiClient.get('/boulevard/BlvBoulevardShopCategory/importTemplate'),
  },

  statuses: {
    getAll: (params?: {
      Name?: string;
      PageNum?: number;
      PageSize?: number;
      Sort?: string;
      SortType?: string;
    }) => {
      const queryParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
          }
        });
      }
      const query = queryParams.toString();
      return apiClient.get<PaginatedResponse<BlvBoulevardShopStatus>>(
        `/boulevard/BlvBoulevardShopStatus/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      apiClient.get<BlvBoulevardShopStatus>(`/boulevard/BlvBoulevardShopStatus/${id}`),

    create: (data: CreateStatusRequest) =>
      apiClient.post<BlvBoulevardShopStatus>('/boulevard/BlvBoulevardShopStatus', data),

    update: (data: CreateStatusRequest & { id: number }) =>
      apiClient.put<BlvBoulevardShopStatus>('/boulevard/BlvBoulevardShopStatus', data),

    delete: (ids: number[]) =>
      apiClient.post(`/boulevard/BlvBoulevardShopStatus/delete/${ids.join(',')}`),

    export: () =>
      apiClient.get('/boulevard/BlvBoulevardShopStatus/export'),

    clean: () =>
      apiClient.post('/boulevard/BlvBoulevardShopStatus/clean'),

    importData: (file: FormData) =>
      apiClient.post('/boulevard/BlvBoulevardShopStatus/importData', file),

    importTemplate: () =>
      apiClient.get('/boulevard/BlvBoulevardShopStatus/importTemplate'),
  }
};

export default boulevardApi;