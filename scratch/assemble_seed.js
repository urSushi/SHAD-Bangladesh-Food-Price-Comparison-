import fs from "node:fs";
import path from "node:path";
import { restaurants } from "./restaurants_data.js";
import { foods } from "./foods_data.js";

const coupons = [
  {
    id: 1,
    platform_name: "foodpanda",
    code: "FPPROMO",
    discount_type: "fixed",
    discount_value: 50,
    min_order: 300,
    description: "৳50 off on orders over ৳300 on foodpanda BD",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 2,
    platform_name: "All",
    code: "BKASH25",
    discount_type: "percentage",
    discount_value: 20,
    min_order: 250,
    max_discount: 70,
    description: "20% discount (up to ৳70) when paying with bKash",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 3,
    platform_name: "Pathao Food",
    code: "FREEDEL",
    discount_type: "free_delivery",
    discount_value: 45,
    min_order: 399,
    description: "Free delivery on orders over ৳399 on Pathao Food",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 4,
    platform_name: "Foodi",
    code: "FOODIFIRST",
    discount_type: "fixed",
    discount_value: 60,
    min_order: 350,
    description: "Flat ৳60 discount on your order at Foodi BD",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 5,
    platform_name: "All",
    code: "NAGAD15",
    discount_type: "percentage",
    discount_value: 15,
    min_order: 200,
    max_discount: 50,
    description: "15% discount (up to ৳50) when paying with Nagad",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 6,
    platform_name: "Pathao Food",
    code: "CHILLOX35",
    discount_type: "fixed",
    discount_value: 35,
    min_order: 300,
    description: "৳35 off on Chillox Burgers on Pathao Food",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 7,
    platform_name: "foodpanda",
    code: "PANDAPRO",
    discount_type: "free_delivery",
    discount_value: 30,
    min_order: 199,
    description: "Free delivery for Pandapro members on foodpanda",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 8,
    platform_name: "Pathao Food",
    code: "PATHAOCRAVE",
    discount_type: "fixed",
    discount_value: 40,
    min_order: 350,
    description: "৳40 off on Biryani & Burger cravings on Pathao Food",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 9,
    platform_name: "Foodi",
    code: "FOODIMEGA",
    discount_type: "fixed",
    discount_value: 80,
    min_order: 600,
    description: "Mega weekend discount: ৳80 off over ৳600 on Foodi BD",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
  {
    id: 10,
    platform_name: "All",
    code: "DHAKA50",
    discount_type: "fixed",
    discount_value: 50,
    min_order: 400,
    description: "৳50 off for any Dhaka foodie across all platforms",
    is_active: true,
    expires_at: "2026-12-31T23:59:59Z",
  },
];

const fileContent = `export interface BranchSeed {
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
  platforms: {
    pathao: boolean;
    foodpanda: boolean;
    foodi: boolean;
  };
}

export interface RestaurantSeed {
  id: number;
  name: string;
  slug: string;
  cuisine: string;
  rating: number;
  reviews_count: string;
  logo_url: string;
  address: string;
  locations: string[];
  branches: BranchSeed[];
}

export interface PlatformListingSeed {
  platform_name: "Pathao Food" | "foodpanda" | "Foodi";
  item_price: number;
  delivery_fee: number;
  platform_fee: number;
  eta: string;
  url: string;
  discount_label?: string;
  is_available: boolean;
}

export interface FoodItemSeed {
  id: number;
  restaurant_id: number;
  name: string;
  category: "Bangladeshi" | "Burgers" | "Asian" | "Indian" | "Pizza" | "Fast Food" | "Cafe & Desserts" | "Vegetarian";
  description: string;
  rating: number;
  reviews_count: string;
  is_popular: boolean;
  is_veg: boolean;
  image_url?: string;
  platforms: PlatformListingSeed[];
}

export interface CouponSeed {
  id: number;
  platform_name: "Pathao Food" | "foodpanda" | "Foodi" | "All";
  code: string;
  discount_type: "percentage" | "fixed" | "free_delivery";
  discount_value: number;
  min_order: number;
  max_discount?: number;
  description: string;
  is_active: boolean;
  expires_at: string;
}

export const seedRestaurants: RestaurantSeed[] = ${JSON.stringify(restaurants, null, 2)};

export const seedFoodItems: FoodItemSeed[] = ${JSON.stringify(foods, null, 2)};

export const seedCoupons: CouponSeed[] = ${JSON.stringify(coupons, null, 2)};
`;

const targetPath = path.resolve("backend/src/db/seedData.ts");
fs.writeFileSync(targetPath, fileContent, "utf-8");
console.log(`Successfully generated backend/src/db/seedData.ts with ${restaurants.length} restaurants, ${restaurants.reduce((acc, r) => acc + r.branches.length, 0)} branches, and ${foods.length} food items.`);
