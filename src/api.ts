import {
  getClientRestaurants,
  getClientFoods,
  getClientRestaurantDetails,
  FALLBACK_COUPONS,
} from "./data/fallbackData";

// API client for SHAD Food Price Comparison Engine
const API_BASE = "/api";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
  phone?: string;
  default_location?: string;
}

export interface PlatformPricing {
  name: "Pathao Food" | "foodpanda" | "Foodi";
  item: number;
  delivery: number;
  platform_fee?: number;
  eta: string;
  url: string;
  discount_label?: string;
  is_available: boolean;
  total: number;
}

export interface FoodItem {
  id: number;
  restaurant_id: number;
  name: string;
  category: string;
  description: string;
  rating: number;
  reviews: string;
  popular?: boolean;
  veg?: boolean;
  image_url?: string;
  restaurant: string;
  restaurant_slug?: string;
  restaurant_cuisine?: string;
  restaurant_address?: string;
  platforms: PlatformPricing[];
  bestDeal: {
    platform: string;
    minTotal: number;
    maxTotal: number;
    savings: number;
  };
}

export interface RestaurantBranch {
  id: number;
  restaurant_id: number;
  name: string;
  area: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  opening_hours: string;
  is_open: boolean;
  distance_km?: number;
  platforms: {
    pathao: boolean;
    foodpanda: boolean;
    foodi: boolean;
  };
}

export interface Restaurant {
  id: number;
  name: string;
  slug: string;
  cuisine: string;
  rating: number;
  reviews_count: string;
  logo_url: string;
  address: string;
  locations: string[];
  total_dishes?: number;
  branches_count?: number;
  branches: RestaurantBranch[];
  nearest_branch?: RestaurantBranch;
  distance_km?: number;
}

export interface Coupon {
  id: number;
  platform_name: string;
  code: string;
  discount_type: "percentage" | "fixed" | "free_delivery";
  discount_value: number;
  min_order: number;
  max_discount?: number;
  description: string;
  is_active: boolean;
  expires_at: string;
}

export interface AdminStats {
  totalDishes: number;
  totalVendors: number;
  activeCoupons: number;
  totalUsers: number;
  avgSavingsBdt: number;
  lastSync: string;
  databaseEngine: string;
}

export const api = {
  getToken(): string | null {
    return localStorage.getItem("shad_token");
  },

  setToken(token: string) {
    localStorage.setItem("shad_token", token);
  },

  clearToken() {
    localStorage.removeItem("shad_token");
  },

  getAuthHeaders(): HeadersInit {
    const token = this.getToken();
    return token
      ? {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        }
      : {
          "Content-Type": "application/json",
        };
  },

  async getFoods(params?: {
    category?: string;
    search?: string;
    sort?: string;
    location?: string;
  }): Promise<{ success: boolean; data: FoodItem[]; count: number }> {
    try {
      const query = new URLSearchParams();
      if (params?.category && params.category !== "All") query.append("category", params.category);
      if (params?.search) query.append("search", params.search);
      if (params?.sort) query.append("sort", params.sort);
      if (params?.location) query.append("location", params.location);

      const res = await fetch(`${API_BASE}/foods?${query.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) return json;
      throw new Error("Empty backend data");
    } catch (err) {
      const data = getClientFoods(params);
      return { success: true, count: data.length, data };
    }
  },

  async getRestaurants(params?: {
    search?: string;
    location?: string;
    lat?: number;
    lng?: number;
  }): Promise<{ success: boolean; data: Restaurant[]; count: number }> {
    try {
      const query = new URLSearchParams();
      if (params?.search) query.append("search", params.search);
      if (params?.location) query.append("location", params.location);
      if (params?.lat !== undefined && params?.lng !== undefined) {
        query.append("lat", String(params.lat));
        query.append("lng", String(params.lng));
      }
      const res = await fetch(`${API_BASE}/restaurants?${query.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) return json;
      throw new Error("Empty backend data");
    } catch (err) {
      const data = getClientRestaurants(params);
      return { success: true, count: data.length, data };
    }
  },

  async getRestaurantDetails(
    id: number,
    params?: { branch_id?: number; location?: string; lat?: number; lng?: number }
  ): Promise<{
    success: boolean;
    data: Restaurant & {
      branches: RestaurantBranch[];
      active_branch: RestaurantBranch;
      dishes: FoodItem[];
    };
  }> {
    try {
      const query = new URLSearchParams();
      if (params?.branch_id) query.append("branch_id", String(params.branch_id));
      if (params?.location) query.append("location", params.location);
      if (params?.lat !== undefined && params?.lng !== undefined) {
        query.append("lat", String(params.lat));
        query.append("lng", String(params.lng));
      }
      const res = await fetch(`${API_BASE}/restaurants/${id}?${query.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      if (json.success && json.data) return json;
      throw new Error("Empty backend data");
    } catch (err) {
      const data = getClientRestaurantDetails(id, params);
      if (data) {
        return { success: true, data: data as any };
      }
      throw err;
    }
  },

  async getCoupons(platform?: string): Promise<{ success: boolean; data: Coupon[] }> {
    try {
      const query = platform && platform !== "All" ? `?platform=${encodeURIComponent(platform)}` : "";
      const res = await fetch(`${API_BASE}/coupons${query}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      if (json.success && json.data && json.data.length > 0) return json;
      throw new Error("Empty backend data");
    } catch (err) {
      let filtered = FALLBACK_COUPONS;
      if (platform && platform !== "All") {
        filtered = filtered.filter((c) => c.platform_name.toLowerCase() === platform.toLowerCase());
      }
      return { success: true, data: filtered };
    }
  },

  async calculateBestCoupon(platform_name: string, subtotal: number) {
    const res = await fetch(`${API_BASE}/coupons/calculate-best`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform_name, subtotal }),
    });
    return res.json();
  },

  async login(email: string, password: string): Promise<{ success: boolean; token: string; user: User; message?: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  },

  async register(payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    default_location?: string;
    role?: string;
    adminSecret?: string;
  }): Promise<{ success: boolean; token: string; user: User; message?: string }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  },

  async getMe(): Promise<{ success: boolean; user: User }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async getFavorites(): Promise<{ success: boolean; data: any[] }> {
    const res = await fetch(`${API_BASE}/favorites`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async toggleFavorite(food_item_id: number): Promise<{ success: boolean; isFavorite: boolean }> {
    const res = await fetch(`${API_BASE}/favorites/toggle`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ food_item_id }),
    });
    return res.json();
  },

  // Admin APIs
  async getAdminStats(): Promise<{ success: boolean; stats: AdminStats; recentSyncs: any[] }> {
    const res = await fetch(`${API_BASE}/admin/stats`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async addFoodItem(item: any): Promise<{ success: boolean; message: string; data?: any }> {
    const res = await fetch(`${API_BASE}/admin/foods`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(item),
    });
    return res.json();
  },

  async deleteFoodItem(id: number): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/admin/foods/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async addCoupon(coupon: any): Promise<{ success: boolean; message: string; data?: any }> {
    const res = await fetch(`${API_BASE}/admin/coupons`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(coupon),
    });
    return res.json();
  },

  async deleteCoupon(id: number): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/admin/coupons/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async getUsers(): Promise<{ success: boolean; data: User[] }> {
    const res = await fetch(`${API_BASE}/admin/users`, {
      headers: this.getAuthHeaders(),
    });
    return res.json();
  },

  async triggerSync(platform?: string): Promise<{ success: boolean; message: string; syncResults: any[] }> {
    const res = await fetch(`${API_BASE}/sync/trigger`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ platform: platform || "All" }),
    });
    return res.json();
  },

  async getPlatformIntel(): Promise<{ success: boolean; platforms: any }> {
    const res = await fetch(`${API_BASE}/sync/intel`);
    return res.json();
  },
};
