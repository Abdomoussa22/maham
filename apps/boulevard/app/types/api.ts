export interface BlvBoulevardSeason {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlvBoulevardSeasonZone {
  id: number;
  season_id: number;
  zone_name: string;
  zone_description?: string;
  zone_area: number;
  max_shops: number;
  rental_price_per_sqm: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
  season?: BlvBoulevardSeason;
}

export interface BlvBoulevardShopCategory {
  id: number;
  category_name: string;
  category_description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlvBoulevardShopStatus {
  id: number;
  status_name: string;
  status_description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface BlvBoulevardShop {
  id: number;
  zone_id: number;
  category_id: number;
  status_id: number;
  shop_name: string;
  shop_description?: string;
  shop_area: number;
  monthly_rent: number;
  owner_name?: string;
  owner_contact?: string;
  owner_email?: string;
  lease_start_date?: string;
  lease_end_date?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  zone?: BlvBoulevardSeasonZone;
  category?: BlvBoulevardShopCategory;
  status?: BlvBoulevardShopStatus;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface CreateSeasonRequest {
  name: string;
  start_date: string;
  end_date: string;
  description?: string;
  is_active?: boolean;
}

export interface CreateZoneRequest {
  season_id: number;
  zone_name: string;
  zone_description?: string;
  zone_area: number;
  max_shops: number;
  rental_price_per_sqm: number;
  is_available?: boolean;
}

export interface CreateShopRequest {
  zone_id: number;
  category_id: number;
  status_id: number;
  shop_name: string;
  shop_description?: string;
  shop_area: number;
  monthly_rent: number;
  owner_name?: string;
  owner_contact?: string;
  owner_email?: string;
  lease_start_date?: string;
  lease_end_date?: string;
  is_active?: boolean;
}

export interface CreateCategoryRequest {
  category_name: string;
  category_description?: string;
  is_active?: boolean;
}

export interface CreateStatusRequest {
  status_name: string;
  status_description?: string;
  is_active?: boolean;
}