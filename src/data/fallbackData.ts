import {
  seedRestaurants,
  seedFoodItems,
  seedCoupons,
  RestaurantSeed,
  FoodItemSeed,
} from "../../backend/src/db/seedData";
import { DHAKA_AREAS_COORDS } from "../dhakaLocations";
import { FoodItem, Restaurant, RestaurantBranch, Coupon } from "../api";

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function getClientRestaurants(params?: {
  location?: string;
  lat?: number;
  lng?: number;
  search?: string;
}): Restaurant[] {
  let userLat: number | null = params?.lat ?? null;
  let userLng: number | null = params?.lng ?? null;

  if ((userLat === null || userLng === null) && params?.location) {
    const coords = DHAKA_AREAS_COORDS[params.location];
    if (coords) {
      userLat = coords.lat;
      userLng = coords.lng;
    }
  }

  let list: Restaurant[] = seedRestaurants.map((r: RestaurantSeed) => {
    const dishes = seedFoodItems.filter((f) => f.restaurant_id === r.id);
    const branches: RestaurantBranch[] = (r.branches || []).map((b) => {
      let distance_km: number | undefined;
      if (userLat !== null && userLng !== null) {
        distance_km = calculateDistanceKm(userLat, userLng, b.latitude, b.longitude);
      }
      return {
        ...b,
        distance_km,
      };
    });

    if (userLat !== null && userLng !== null) {
      branches.sort((a, b) => (a.distance_km || 999) - (b.distance_km || 999));
    }

    const nearest_branch = branches[0] || undefined;
    const distance_km = nearest_branch?.distance_km;

    return {
      id: r.id,
      name: r.name,
      slug: r.slug,
      cuisine: r.cuisine,
      rating: r.rating,
      reviews_count: r.reviews_count,
      logo_url: r.logo_url,
      address: r.address,
      locations: r.locations,
      total_dishes: dishes.length,
      branches_count: branches.length,
      branches,
      nearest_branch,
      distance_km,
    };
  });

  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.branches.some(
          (b) => b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q)
        )
    );
  }

  if (userLat !== null && userLng !== null) {
    list.sort((a, b) => (a.distance_km || 999) - (b.distance_km || 999));
  } else {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

export function getClientFoods(params?: {
  location?: string;
  category?: string;
  search?: string;
  sort?: string;
}): FoodItem[] {
  let list: FoodItem[] = seedFoodItems.map((f: FoodItemSeed) => {
    const rest = seedRestaurants.find((r) => r.id === f.restaurant_id);
    const platformPrices = f.platforms.map((p) => {
      const total = p.item_price + p.delivery_fee + p.platform_fee;
      return {
        name: p.platform_name,
        item: p.item_price,
        delivery: p.delivery_fee,
        platform_fee: p.platform_fee,
        eta: p.eta,
        url: p.url,
        discount_label: p.discount_label,
        is_available: p.is_available,
        total,
      };
    });

    const available = platformPrices.filter((p) => p.is_available);
    const totals = available.map((p) => p.total);
    const minTotal = totals.length ? Math.min(...totals) : 0;
    const maxTotal = totals.length ? Math.max(...totals) : 0;
    const bestPlatform = available.find((p) => p.total === minTotal)?.name || "Pathao Food";

    return {
      id: f.id,
      restaurant_id: f.restaurant_id,
      name: f.name,
      category: f.category,
      description: f.description,
      rating: f.rating,
      reviews: f.reviews_count,
      popular: f.is_popular,
      veg: f.is_veg,
      image_url: f.image_url,
      restaurant: rest?.name || "Local Restaurant",
      restaurant_slug: rest?.slug,
      restaurant_cuisine: rest?.cuisine,
      restaurant_address: rest?.address,
      platforms: platformPrices,
      bestDeal: {
        platform: bestPlatform,
        minTotal,
        maxTotal,
        savings: Math.max(0, maxTotal - minTotal),
      },
    };
  });

  if (params?.category && params.category !== "All") {
    if (params.category === "Vegetarian") {
      list = list.filter((f) => f.veg);
    } else {
      list = list.filter((f) => f.category === params.category);
    }
  }

  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.restaurant.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
  }

  return list;
}

export function getClientRestaurantDetails(
  id: number,
  params?: { branch_id?: number; location?: string; lat?: number; lng?: number }
) {
  const all = getClientRestaurants(params);
  const rest = all.find((r) => r.id === id);
  if (!rest) return null;

  let activeBranch = rest.branches[0];
  if (params?.branch_id) {
    const matched = rest.branches.find((b) => b.id === params.branch_id);
    if (matched) activeBranch = matched;
  }

  const dishes = getClientFoods(params).filter((f) => f.restaurant_id === id);

  return {
    ...rest,
    active_branch: activeBranch,
    dishes,
  };
}

export const FALLBACK_COUPONS: Coupon[] = seedCoupons.map((c) => ({
  ...c,
  discount_type: c.discount_type as any,
}));
