import api from '../../../../packages/Api/axiosInstance';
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
      return api.get<PaginatedResponse<BlvBoulevardSeason>>(
        `/boulevard/BlvBoulevardSeasons/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      api.get<BlvBoulevardSeason>(`/boulevard/BlvBoulevardSeasons/${id}`),

    create: (data: CreateSeasonRequest) =>
      api.post<BlvBoulevardSeason>('/boulevard/BlvBoulevardSeasons', data),

    update: (data: CreateSeasonRequest & { id: number }) =>
      api.put<BlvBoulevardSeason>('/boulevard/BlvBoulevardSeasons', data),

    delete: (ids: number[]) =>
      api.post(`/boulevard/BlvBoulevardSeasons/delete/${ids.join(',')}`),

    export: () =>
      api.get('/boulevard/BlvBoulevardSeasons/export'),

    clean: () =>
      api.post('/boulevard/BlvBoulevardSeasons/clean'),

    importData: (file: FormData) =>
      api.post('/boulevard/BlvBoulevardSeasons/importData', file),

    importTemplate: () =>
      api.get('/boulevard/BlvBoulevardSeasons/importTemplate'),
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
      return api.get<PaginatedResponse<BlvBoulevardSeasonZone>>(
        `/boulevard/BlvBoulevardSeasonZones/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      api.get<BlvBoulevardSeasonZone>(`/boulevard/BlvBoulevardSeasonZones/${id}`),

    create: (data: CreateZoneRequest) =>
      api.post<BlvBoulevardSeasonZone>('/boulevard/BlvBoulevardSeasonZones', data),

    update: (data: CreateZoneRequest & { id: number }) =>
      api.put<BlvBoulevardSeasonZone>('/boulevard/BlvBoulevardSeasonZones', data),

    delete: (ids: number[]) =>
      api.post(`/boulevard/BlvBoulevardSeasonZones/delete/${ids.join(',')}`),

    export: () =>
      api.get('/boulevard/BlvBoulevardSeasonZones/export'),

    clean: () =>
      api.post('/boulevard/BlvBoulevardSeasonZones/clean'),

    importData: (file: FormData) =>
      api.post('/boulevard/BlvBoulevardSeasonZones/importData', file),

    importTemplate: () =>
      api.get('/boulevard/BlvBoulevardSeasonZones/importTemplate'),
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
      return api.get<PaginatedResponse<BlvBoulevardShop>>(
        `/boulevard/BlvBoulevardShops/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      api.get<BlvBoulevardShop>(`/boulevard/BlvBoulevardShops/${id}`),

    create: (data: CreateShopRequest) =>
      api.post<BlvBoulevardShop>('/boulevard/BlvBoulevardShops', data),

    update: (data: CreateShopRequest & { id: number }) =>
      api.put<BlvBoulevardShop>('/boulevard/BlvBoulevardShops', data),

    delete: (ids: number[]) =>
      api.post(`/boulevard/BlvBoulevardShops/delete/${ids.join(',')}`),

    export: () =>
      api.get('/boulevard/BlvBoulevardShops/export'),

    clean: () =>
      api.post('/boulevard/BlvBoulevardShops/clean'),

    importData: (file: FormData) =>
      api.post('/boulevard/BlvBoulevardShops/importData', file),

    importTemplate: () =>
      api.get('/boulevard/BlvBoulevardShops/importTemplate'),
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
      return api.get<PaginatedResponse<BlvBoulevardShopCategory>>(
        `/boulevard/BlvBoulevardShopCategory/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      api.get<BlvBoulevardShopCategory>(`/boulevard/BlvBoulevardShopCategory/${id}`),

    create: (data: CreateCategoryRequest) =>
      api.post<BlvBoulevardShopCategory>('/boulevard/BlvBoulevardShopCategory', data),

    update: (data: CreateCategoryRequest & { id: number }) =>
      api.put<BlvBoulevardShopCategory>('/boulevard/BlvBoulevardShopCategory', data),

    delete: (ids: number[]) =>
      api.post(`/boulevard/BlvBoulevardShopCategory/delete/${ids.join(',')}`),

    export: () =>
      api.get('/boulevard/BlvBoulevardShopCategory/export'),

    clean: () =>
      api.post('/boulevard/BlvBoulevardShopCategory/clean'),

    importData: (file: FormData) =>
      api.post('/boulevard/BlvBoulevardShopCategory/importData', file),

    importTemplate: () =>
      api.get('/boulevard/BlvBoulevardShopCategory/importTemplate'),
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
      return api.get<PaginatedResponse<BlvBoulevardShopStatus>>(
        `/boulevard/BlvBoulevardShopStatus/list${query ? `?${query}` : ''}`
      );
    },

    getById: (id: number) =>
      api.get<BlvBoulevardShopStatus>(`/boulevard/BlvBoulevardShopStatus/${id}`),

    create: (data: CreateStatusRequest) =>
      api.post<BlvBoulevardShopStatus>('/boulevard/BlvBoulevardShopStatus', data),

    update: (data: CreateStatusRequest & { id: number }) =>
      api.put<BlvBoulevardShopStatus>('/boulevard/BlvBoulevardShopStatus', data),

    delete: (ids: number[]) =>
      api.post(`/boulevard/BlvBoulevardShopStatus/delete/${ids.join(',')}`),

    export: () =>
      api.get('/boulevard/BlvBoulevardShopStatus/export'),

    clean: () =>
      api.post('/boulevard/BlvBoulevardShopStatus/clean'),

    importData: (file: FormData) =>
      api.post('/boulevard/BlvBoulevardShopStatus/importData', file),

    importTemplate: () =>
      api.get('/boulevard/BlvBoulevardShopStatus/importTemplate'),
  }
};

export default boulevardApi;