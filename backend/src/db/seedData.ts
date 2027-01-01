export interface BranchSeed {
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

export const seedRestaurants: RestaurantSeed[] = [
  {
    "id": 1,
    "name": "Sultan’s Dine",
    "slug": "sultans-dine",
    "cuisine": "Kacchi Biryani, Mughlai & Borhani",
    "rating": 4.8,
    "reviews_count": "4.8k",
    "logo_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=150&auto=format&fit=crop&q=80",
    "address": "Green Akshay Plaza, Satmasjid Road, Dhanmondi, Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Gulshan 1, Dhaka",
      "Gulshan 2, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Bailey Road, Dhaka",
      "Mirpur 10, Dhaka",
      "Bashundhara, Dhaka"
    ],
    "branches": [
      {
        "id": 101,
        "restaurant_id": 1,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "Green Akshay Plaza, 2nd Floor, Satmasjid Road, Dhanmondi",
        "latitude": 23.7461,
        "longitude": 90.3742,
        "phone": "+880 1711-555001",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 102,
        "restaurant_id": 1,
        "name": "Gulshan 2 (Gulshan Avenue)",
        "area": "Gulshan 2, Dhaka",
        "address": "Plot 34, Gulshan Avenue, Gulshan 2",
        "latitude": 23.7925,
        "longitude": 90.4152,
        "phone": "+880 1711-555002",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 103,
        "restaurant_id": 1,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 54, Road 11, Block C, Banani",
        "latitude": 23.7937,
        "longitude": 90.4043,
        "phone": "+880 1711-555003",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": false
        }
      },
      {
        "id": 104,
        "restaurant_id": 1,
        "name": "Uttara (Sector 3)",
        "area": "Uttara, Dhaka",
        "address": "Plot 18, Jasimuddin Avenue, Sector 3, Uttara",
        "latitude": 23.8681,
        "longitude": 90.3995,
        "phone": "+880 1711-555004",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 105,
        "restaurant_id": 1,
        "name": "Bailey Road (Navana Tower)",
        "area": "Bailey Road, Dhaka",
        "address": "Navana Bailey Star, 1st Floor, New Bailey Road",
        "latitude": 23.7412,
        "longitude": 90.4078,
        "phone": "+880 1711-555005",
        "opening_hours": "11:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": false,
          "foodi": true
        }
      },
      {
        "id": 106,
        "restaurant_id": 1,
        "name": "Mirpur 10 (Rokeya Sarani)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 12, Block C, Begum Rokeya Sarani, Mirpur 10",
        "latitude": 23.8069,
        "longitude": 90.3687,
        "phone": "+880 1711-555006",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 107,
        "restaurant_id": 1,
        "name": "Bashundhara R/A (Main Gate)",
        "area": "Bashundhara, Dhaka",
        "address": "Plot 3, Block A, Main Gate Road, Bashundhara R/A",
        "latitude": 23.8162,
        "longitude": 90.4355,
        "phone": "+880 1711-555007",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 2,
    "name": "Kacchi Bhai",
    "slug": "kacchi-bhai",
    "cuisine": "Basmati Kacchi Biryani & Borhani",
    "rating": 4.7,
    "reviews_count": "4.2k",
    "logo_url": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=150&auto=format&fit=crop&q=80",
    "address": "Satmasjid Road, Dhanmondi, Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Mirpur 10, Dhaka",
      "Khilgaon, Dhaka",
      "Bailey Road, Dhaka",
      "Bashundhara, Dhaka"
    ],
    "branches": [
      {
        "id": 201,
        "restaurant_id": 2,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 42, Satmasjid Road, Dhanmondi",
        "latitude": 23.7465,
        "longitude": 90.3738,
        "phone": "+880 1722-666001",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 202,
        "restaurant_id": 2,
        "name": "Banani (Kamal Ataturk)",
        "area": "Banani, Dhaka",
        "address": "Plot 67/A, Kemal Ataturk Avenue, Banani",
        "latitude": 23.7932,
        "longitude": 90.4048,
        "phone": "+880 1722-666002",
        "opening_hours": "11:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 203,
        "restaurant_id": 2,
        "name": "Uttara (Sector 7)",
        "area": "Uttara, Dhaka",
        "address": "Plot 9, Rabindra Sarani, Sector 7, Uttara",
        "latitude": 23.8685,
        "longitude": 90.3985,
        "phone": "+880 1722-666003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 204,
        "restaurant_id": 2,
        "name": "Khilgaon (Taltola)",
        "area": "Khilgaon, Dhaka",
        "address": "Taltola City Corporation Market, Khilgaon",
        "latitude": 23.7515,
        "longitude": 90.423,
        "phone": "+880 1722-666004",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 205,
        "restaurant_id": 2,
        "name": "Mirpur 10 (Main Roundabout)",
        "area": "Mirpur 10, Dhaka",
        "address": "Circle 10, Mirpur, Dhaka",
        "latitude": 23.8072,
        "longitude": 90.3692,
        "phone": "+880 1722-666005",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": false
        }
      },
      {
        "id": 206,
        "restaurant_id": 2,
        "name": "Bashundhara R/A",
        "area": "Bashundhara, Dhaka",
        "address": "Block C, Road 2, Bashundhara R/A",
        "latitude": 23.8155,
        "longitude": 90.436,
        "phone": "+880 1722-666006",
        "opening_hours": "11:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 3,
    "name": "Chillox",
    "slug": "chillox",
    "cuisine": "Gourmet Beef Smash Burgers & Naga Wings",
    "rating": 4.7,
    "reviews_count": "3.9k",
    "logo_url": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=150&auto=format&fit=crop&q=80",
    "address": "Multiple Outlets across Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Khilgaon, Dhaka",
      "Mirpur 10, Dhaka",
      "Bailey Road, Dhaka",
      "Bashundhara, Dhaka"
    ],
    "branches": [
      {
        "id": 301,
        "restaurant_id": 3,
        "name": "Dhanmondi (Old 27 / New 16)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 38, Road 27, Dhanmondi",
        "latitude": 23.752,
        "longitude": 90.3725,
        "phone": "+880 1733-777001",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 302,
        "restaurant_id": 3,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 82, Road 11, Block D, Banani",
        "latitude": 23.7942,
        "longitude": 90.4038,
        "phone": "+880 1733-777002",
        "opening_hours": "12:00 PM – 12:00 AM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 303,
        "restaurant_id": 3,
        "name": "Uttara (Sector 4)",
        "area": "Uttara, Dhaka",
        "address": "House 14, Road 7, Sector 4, Uttara",
        "latitude": 23.8675,
        "longitude": 90.398,
        "phone": "+880 1733-777003",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 304,
        "restaurant_id": 3,
        "name": "Khilgaon (Shahid Baki Road)",
        "area": "Khilgaon, Dhaka",
        "address": "House 598/C, Shahid Baki Road, Khilgaon",
        "latitude": 23.7518,
        "longitude": 90.4222,
        "phone": "+880 1733-777004",
        "opening_hours": "12:30 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 305,
        "restaurant_id": 3,
        "name": "Mirpur 10 (Benaroshi Palli)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 8, Block A, Original 10, Mirpur",
        "latitude": 23.8062,
        "longitude": 90.368,
        "phone": "+880 1733-777005",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 4,
    "name": "Madchef",
    "slug": "madchef",
    "cuisine": "Artisan Burgers, Crispy Momos & Gyro Fries",
    "rating": 4.6,
    "reviews_count": "2.8k",
    "logo_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&auto=format&fit=crop&q=80",
    "address": "Banani 11 & Dhanmondi, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Gulshan 1, Dhaka"
    ],
    "branches": [
      {
        "id": 401,
        "restaurant_id": 4,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 71, Road 11, Block D, Banani",
        "latitude": 23.794,
        "longitude": 90.404,
        "phone": "+880 1744-888001",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 402,
        "restaurant_id": 4,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "Navana GH Heights, Satmasjid Road, Dhanmondi",
        "latitude": 23.745,
        "longitude": 90.375,
        "phone": "+880 1744-888002",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 403,
        "restaurant_id": 4,
        "name": "Uttara (Sector 11)",
        "area": "Uttara, Dhaka",
        "address": "Plot 25, Gausul Azam Avenue, Sector 11, Uttara",
        "latitude": 23.874,
        "longitude": 90.392,
        "phone": "+880 1744-888003",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 5,
    "name": "Takeout",
    "slug": "takeout",
    "cuisine": "American Monster Burgers, Wedges & Wings",
    "rating": 4.6,
    "reviews_count": "3.5k",
    "logo_url": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=150&auto=format&fit=crop&q=80",
    "address": "Dhanmondi, Banani, Uttara, Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Mirpur 10, Dhaka",
      "Khilgaon, Dhaka"
    ],
    "branches": [
      {
        "id": 501,
        "restaurant_id": 5,
        "name": "Dhanmondi (Road 2)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 22, Road 2, Dhanmondi",
        "latitude": 23.742,
        "longitude": 90.38,
        "phone": "+880 1755-999001",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 502,
        "restaurant_id": 5,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 32, Road 11, Block G, Banani",
        "latitude": 23.793,
        "longitude": 90.405,
        "phone": "+880 1755-999002",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 503,
        "restaurant_id": 5,
        "name": "Uttara (Sector 3)",
        "area": "Uttara, Dhaka",
        "address": "Plot 12, Rabindra Sarani, Sector 3, Uttara",
        "latitude": 23.869,
        "longitude": 90.397,
        "phone": "+880 1755-999003",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 6,
    "name": "The Pizza Guy",
    "slug": "the-pizza-guy",
    "cuisine": "Artisan Detroit Deep Dish & Neapolitan Pizzas",
    "rating": 4.7,
    "reviews_count": "2.1k",
    "logo_url": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=150&auto=format&fit=crop&q=80",
    "address": "Banani Road 11, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Gulshan 1, Dhaka",
      "Gulshan 2, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka"
    ],
    "branches": [
      {
        "id": 601,
        "restaurant_id": 6,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 54, Road 11, Block D, Banani",
        "latitude": 23.7937,
        "longitude": 90.4043,
        "phone": "+880 1766-000001",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 602,
        "restaurant_id": 6,
        "name": "Gulshan 1 (Avenue Road)",
        "area": "Gulshan 1, Dhaka",
        "address": "Plot 10, Road 136, Gulshan 1",
        "latitude": 23.778,
        "longitude": 90.416,
        "phone": "+880 1766-000002",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 603,
        "restaurant_id": 6,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "Rangs Fortune Square, Satmasjid Road, Dhanmondi",
        "latitude": 23.746,
        "longitude": 90.374,
        "phone": "+880 1766-000003",
        "opening_hours": "12:30 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": false
        }
      }
    ]
  },
  {
    "id": 7,
    "name": "Pizza Hut Bangladesh",
    "slug": "pizza-hut-bangladesh",
    "cuisine": "Pan Pizzas, Pastas & Cheesy Garlic Breads",
    "rating": 4.5,
    "reviews_count": "4.1k",
    "logo_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&auto=format&fit=crop&q=80",
    "address": "Multiple Outlets across Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Gulshan 1, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Mirpur 10, Dhaka",
      "Bashundhara, Dhaka"
    ],
    "branches": [
      {
        "id": 701,
        "restaurant_id": 7,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 74, Satmasjid Road, Dhanmondi",
        "latitude": 23.747,
        "longitude": 90.3735,
        "phone": "+880 1788-333001",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 702,
        "restaurant_id": 7,
        "name": "Gulshan 1 (Circle 1)",
        "area": "Gulshan 1, Dhaka",
        "address": "Gulshan Avenue, Gulshan 1 Circle",
        "latitude": 23.7785,
        "longitude": 90.4165,
        "phone": "+880 1788-333002",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 703,
        "restaurant_id": 7,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 45, Road 11, Block C, Banani",
        "latitude": 23.793,
        "longitude": 90.4045,
        "phone": "+880 1788-333003",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 704,
        "restaurant_id": 7,
        "name": "Uttara (Sector 7)",
        "area": "Uttara, Dhaka",
        "address": "House 12, Sonargaon Janapath, Sector 7",
        "latitude": 23.8685,
        "longitude": 90.399,
        "phone": "+880 1788-333004",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 705,
        "restaurant_id": 7,
        "name": "Mirpur 10 (Main Road)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 5, Block B, Mirpur 10 Main Road",
        "latitude": 23.8065,
        "longitude": 90.369,
        "phone": "+880 1788-333005",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 8,
    "name": "Star Kabab & Restaurant",
    "slug": "star-kabab",
    "cuisine": "Dhaka Heritage Kabab, Paratha & Falooda",
    "rating": 4.6,
    "reviews_count": "6.7k",
    "logo_url": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=150&auto=format&fit=crop&q=80",
    "address": "Satmasjid Road, Dhanmondi 2, Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Banani, Dhaka",
      "Khilgaon, Dhaka",
      "Bailey Road, Dhaka",
      "Mohammadpur, Dhaka"
    ],
    "branches": [
      {
        "id": 801,
        "restaurant_id": 8,
        "name": "Dhanmondi (Road 2)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 15, Road 2, Dhanmondi",
        "latitude": 23.7415,
        "longitude": 90.382,
        "phone": "+880 1799-444001",
        "opening_hours": "6:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 802,
        "restaurant_id": 8,
        "name": "Banani (Road 17)",
        "area": "Banani, Dhaka",
        "address": "House 34, Road 17, Block E, Banani",
        "latitude": 23.7905,
        "longitude": 90.4065,
        "phone": "+880 1799-444002",
        "opening_hours": "7:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 803,
        "restaurant_id": 8,
        "name": "Khilgaon (Taltola)",
        "area": "Khilgaon, Dhaka",
        "address": "Taltola Bus Stand, Khilgaon",
        "latitude": 23.751,
        "longitude": 90.422,
        "phone": "+880 1799-444003",
        "opening_hours": "7:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 804,
        "restaurant_id": 8,
        "name": "Mohammadpur (Town Hall)",
        "area": "Mohammadpur, Dhaka",
        "address": "Town Hall Market, Mohammadpur",
        "latitude": 23.7585,
        "longitude": 90.3625,
        "phone": "+880 1799-444004",
        "opening_hours": "6:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": false
        }
      }
    ]
  },
  {
    "id": 9,
    "name": "Kiyoshi",
    "slug": "kiyoshi",
    "cuisine": "Japanese Ramen, Bento & Sushi",
    "rating": 4.6,
    "reviews_count": "1.4k",
    "logo_url": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=150&auto=format&fit=crop&q=80",
    "address": "Gulshan 2 & Banani, Dhaka",
    "locations": [
      "Gulshan 1, Dhaka",
      "Gulshan 2, Dhaka",
      "Banani, Dhaka",
      "Dhanmondi, Dhaka"
    ],
    "branches": [
      {
        "id": 901,
        "restaurant_id": 9,
        "name": "Gulshan 2 (Gulshan Avenue)",
        "area": "Gulshan 2, Dhaka",
        "address": "Plot 67, Gulshan Avenue, Gulshan 2",
        "latitude": 23.7935,
        "longitude": 90.416,
        "phone": "+880 1766-111001",
        "opening_hours": "12:30 PM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 902,
        "restaurant_id": 9,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 89, Road 11, Block D, Banani",
        "latitude": 23.7925,
        "longitude": 90.4062,
        "phone": "+880 1766-111002",
        "opening_hours": "12:30 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 903,
        "restaurant_id": 9,
        "name": "Dhanmondi (Shimanto Square)",
        "area": "Dhanmondi, Dhaka",
        "address": "Shop 402, Shimanto Square, Dhanmondi",
        "latitude": 23.7385,
        "longitude": 90.3745,
        "phone": "+880 1766-111003",
        "opening_hours": "12:30 PM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 10,
    "name": "Dhaba",
    "slug": "dhaba",
    "cuisine": "Authentic North Indian & Vegetarian Delicacies",
    "rating": 4.5,
    "reviews_count": "1.8k",
    "logo_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=150&auto=format&fit=crop&q=80",
    "address": "Road 12, Banani, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Gulshan 1, Dhaka",
      "Dhanmondi, Dhaka"
    ],
    "branches": [
      {
        "id": 1001,
        "restaurant_id": 10,
        "name": "Banani (Road 12)",
        "area": "Banani, Dhaka",
        "address": "House 104, Road 12, Block E, Banani",
        "latitude": 23.7915,
        "longitude": 90.4052,
        "phone": "+880 1777-222001",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1002,
        "restaurant_id": 10,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "Plaza A.R., Satmasjid Road, Dhanmondi",
        "latitude": 23.7455,
        "longitude": 90.3748,
        "phone": "+880 1777-222002",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1003,
        "restaurant_id": 10,
        "name": "Gulshan 1 (South Avenue)",
        "area": "Gulshan 1, Dhaka",
        "address": "House 14, South Avenue, Gulshan 1",
        "latitude": 23.777,
        "longitude": 90.417,
        "phone": "+880 1777-222003",
        "opening_hours": "11:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": false,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 11,
    "name": "Alkaderia Restaurant & Cafe",
    "slug": "alkaderia",
    "cuisine": "Traditional Mutton Biryani, Chinese & Breakfast",
    "rating": 4.7,
    "reviews_count": "8.2k",
    "logo_url": "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=150&auto=format&fit=crop&q=80",
    "address": "Rampura Main Road & Khilgaon, Dhaka",
    "locations": [
      "Khilgaon, Dhaka",
      "Badda, Dhaka",
      "Bailey Road, Dhaka",
      "Gulshan 1, Dhaka"
    ],
    "branches": [
      {
        "id": 1101,
        "restaurant_id": 11,
        "name": "Rampura (DIT Road)",
        "area": "Khilgaon, Dhaka",
        "address": "445 DIT Road, East Rampura, Dhaka",
        "latitude": 23.761,
        "longitude": 90.4215,
        "phone": "+880 1712-345001",
        "opening_hours": "6:00 AM – 12:00 AM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1102,
        "restaurant_id": 11,
        "name": "Badda (Link Road)",
        "area": "Badda, Dhaka",
        "address": "Plot 18, Middle Badda Link Road",
        "latitude": 23.7805,
        "longitude": 90.4267,
        "phone": "+880 1712-345002",
        "opening_hours": "7:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1103,
        "restaurant_id": 11,
        "name": "Shantinagar / Bailey Road",
        "area": "Bailey Road, Dhaka",
        "address": "Shantinagar Plaza, Circuit House Road",
        "latitude": 23.743,
        "longitude": 90.412,
        "phone": "+880 1712-345003",
        "opening_hours": "7:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 12,
    "name": "BFC (Best Fried Chicken)",
    "slug": "bfc-bangladesh",
    "cuisine": "Crispy Fried Chicken, Burgers & Sides",
    "rating": 4.5,
    "reviews_count": "5.4k",
    "logo_url": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=150&auto=format&fit=crop&q=80",
    "address": "Multiple Outlets across Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Gulshan 1, Dhaka",
      "Banani, Dhaka",
      "Uttara, Dhaka",
      "Mirpur 10, Dhaka",
      "Mohammadpur, Dhaka"
    ],
    "branches": [
      {
        "id": 1201,
        "restaurant_id": 12,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 52, Satmasjid Road, Dhanmondi",
        "latitude": 23.7475,
        "longitude": 90.373,
        "phone": "+880 1713-456001",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1202,
        "restaurant_id": 12,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 99, Road 11, Block C, Banani",
        "latitude": 23.7935,
        "longitude": 90.4045,
        "phone": "+880 1713-456002",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1203,
        "restaurant_id": 12,
        "name": "Uttara (Sector 7)",
        "area": "Uttara, Dhaka",
        "address": "Plot 15, Sector 7 Main Road, Uttara",
        "latitude": 23.8682,
        "longitude": 90.3988,
        "phone": "+880 1713-456003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1204,
        "restaurant_id": 12,
        "name": "Mirpur 10 (Main Roundabout)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 4, Mirpur 10, Dhaka",
        "latitude": 23.807,
        "longitude": 90.3688,
        "phone": "+880 1713-456004",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 13,
    "name": "Secret Recipe Bangladesh",
    "slug": "secret-recipe",
    "cuisine": "Gourmet Cakes, Asian Fusion Pastas & Steaks",
    "rating": 4.6,
    "reviews_count": "3.2k",
    "logo_url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=150&auto=format&fit=crop&q=80",
    "address": "Gulshan, Dhanmondi, Uttara, Dhaka",
    "locations": [
      "Gulshan 2, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Banani, Dhaka"
    ],
    "branches": [
      {
        "id": 1301,
        "restaurant_id": 13,
        "name": "Gulshan 2 (Gulshan Avenue)",
        "area": "Gulshan 2, Dhaka",
        "address": "Plot 120, Gulshan Avenue, Gulshan 2",
        "latitude": 23.7928,
        "longitude": 90.4155,
        "phone": "+880 1714-567001",
        "opening_hours": "10:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1302,
        "restaurant_id": 13,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 36, Satmasjid Road, Dhanmondi",
        "latitude": 23.748,
        "longitude": 90.3735,
        "phone": "+880 1714-567002",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1303,
        "restaurant_id": 13,
        "name": "Uttara (Sector 3)",
        "area": "Uttara, Dhaka",
        "address": "Plot 30, Rabindra Sarani, Sector 3, Uttara",
        "latitude": 23.8688,
        "longitude": 90.398,
        "phone": "+880 1714-567003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 14,
    "name": "Hakka Dhaka",
    "slug": "hakka-dhaka",
    "cuisine": "Indo-Chinese Noodles, Sizzling Chili Prawns & Dim Sum",
    "rating": 4.7,
    "reviews_count": "2.6k",
    "logo_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=150&auto=format&fit=crop&q=80",
    "address": "Banani & Dhanmondi, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Gulshan 1, Dhaka"
    ],
    "branches": [
      {
        "id": 1401,
        "restaurant_id": 14,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 66, Road 11, Block C, Banani",
        "latitude": 23.7938,
        "longitude": 90.4042,
        "phone": "+880 1715-678001",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1402,
        "restaurant_id": 14,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "Shop 301, Shimanto Square, Dhanmondi",
        "latitude": 23.7388,
        "longitude": 90.3742,
        "phone": "+880 1715-678002",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1403,
        "restaurant_id": 14,
        "name": "Uttara (Sector 7)",
        "area": "Uttara, Dhaka",
        "address": "House 20, Road 5, Sector 7, Uttara",
        "latitude": 23.868,
        "longitude": 90.3985,
        "phone": "+880 1715-678003",
        "opening_hours": "12:30 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": false
        }
      }
    ]
  },
  {
    "id": 15,
    "name": "Burger Xpress",
    "slug": "burger-xpress",
    "cuisine": "Juicy Double Beef Burgers & Cheese Fries",
    "rating": 4.5,
    "reviews_count": "3.7k",
    "logo_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=150&auto=format&fit=crop&q=80",
    "address": "Multiple Outlets across Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Mirpur 10, Dhaka",
      "Khilgaon, Dhaka",
      "Mohammadpur, Dhaka",
      "Uttara, Dhaka"
    ],
    "branches": [
      {
        "id": 1501,
        "restaurant_id": 15,
        "name": "Dhanmondi (Road 27)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 18, Road 27 (Old), Dhanmondi",
        "latitude": 23.7515,
        "longitude": 90.372,
        "phone": "+880 1716-789001",
        "opening_hours": "11:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1502,
        "restaurant_id": 15,
        "name": "Khilgaon (Taltola)",
        "area": "Khilgaon, Dhaka",
        "address": "House 320, Taltola Main Road, Khilgaon",
        "latitude": 23.7512,
        "longitude": 90.4228,
        "phone": "+880 1716-789002",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1503,
        "restaurant_id": 15,
        "name": "Mirpur 10 (Main Road)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 10, Section 10, Mirpur",
        "latitude": 23.8066,
        "longitude": 90.3685,
        "phone": "+880 1716-789003",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 16,
    "name": "Fakruddin Biryani",
    "slug": "fakruddin-biryani",
    "cuisine": "Traditional Old Dhaka Shahi Kacchi & Rezala",
    "rating": 4.6,
    "reviews_count": "5.1k",
    "logo_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=150&auto=format&fit=crop&q=80",
    "address": "Viqarunnisa School Road, Bailey Road & Gulshan, Dhaka",
    "locations": [
      "Bailey Road, Dhaka",
      "Gulshan 1, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka"
    ],
    "branches": [
      {
        "id": 1601,
        "restaurant_id": 16,
        "name": "Bailey Road (Heritage Outlet)",
        "area": "Bailey Road, Dhaka",
        "address": "14 New Bailey Road, Dhaka",
        "latitude": 23.741,
        "longitude": 90.408,
        "phone": "+880 1717-890001",
        "opening_hours": "10:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1602,
        "restaurant_id": 16,
        "name": "Gulshan 1 (Road 132)",
        "area": "Gulshan 1, Dhaka",
        "address": "House 12, Road 132, Gulshan 1",
        "latitude": 23.7778,
        "longitude": 90.4162,
        "phone": "+880 1717-890002",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1603,
        "restaurant_id": 16,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 28, Satmasjid Road, Dhanmondi",
        "latitude": 23.7458,
        "longitude": 90.3742,
        "phone": "+880 1717-890003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 17,
    "name": "Tehari Ghar",
    "slug": "tehari-ghar",
    "cuisine": "Authentic Mustard Oil Beef Tehari & Borhani",
    "rating": 4.6,
    "reviews_count": "3.4k",
    "logo_url": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=150&auto=format&fit=crop&q=80",
    "address": "Satmasjid Road, Dhanmondi & Banani, Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Banani, Dhaka",
      "Mirpur 10, Dhaka",
      "Mohammadpur, Dhaka"
    ],
    "branches": [
      {
        "id": 1701,
        "restaurant_id": 17,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 61, Satmasjid Road, Dhanmondi",
        "latitude": 23.746,
        "longitude": 90.374,
        "phone": "+880 1718-901001",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1702,
        "restaurant_id": 17,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "Plot 40, Road 11, Block D, Banani",
        "latitude": 23.7932,
        "longitude": 90.4048,
        "phone": "+880 1718-901002",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1703,
        "restaurant_id": 17,
        "name": "Mohammadpur (Ring Road)",
        "area": "Mohammadpur, Dhaka",
        "address": "Plot 12, Ring Road, Mohammadpur",
        "latitude": 23.759,
        "longitude": 90.3615,
        "phone": "+880 1718-901003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 18,
    "name": "North End Coffee Roasters",
    "slug": "north-end-coffee",
    "cuisine": "Artisan Coffee, Cinnamon Rolls & Bagel Sandwiches",
    "rating": 4.8,
    "reviews_count": "4.5k",
    "logo_url": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=150&auto=format&fit=crop&q=80",
    "address": "Pragati Sarani, Banani & Dhanmondi, Dhaka",
    "locations": [
      "Gulshan 2, Dhaka",
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Bashundhara, Dhaka"
    ],
    "branches": [
      {
        "id": 1801,
        "restaurant_id": 18,
        "name": "Gulshan 2 (Gulshan Avenue)",
        "area": "Gulshan 2, Dhaka",
        "address": "Plot 84, Gulshan Avenue, Gulshan 2",
        "latitude": 23.7922,
        "longitude": 90.4158,
        "phone": "+880 1719-012001",
        "opening_hours": "7:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1802,
        "restaurant_id": 18,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 50, Road 11, Block C, Banani",
        "latitude": 23.7936,
        "longitude": 90.4044,
        "phone": "+880 1719-012002",
        "opening_hours": "7:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1803,
        "restaurant_id": 18,
        "name": "Dhanmondi (Road 27)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 24, Road 27, Dhanmondi",
        "latitude": 23.7518,
        "longitude": 90.3722,
        "phone": "+880 1719-012003",
        "opening_hours": "7:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1804,
        "restaurant_id": 18,
        "name": "Bashundhara R/A (Main Gate)",
        "area": "Bashundhara, Dhaka",
        "address": "Plot 2, Main Gate Road, Bashundhara R/A",
        "latitude": 23.8165,
        "longitude": 90.4352,
        "phone": "+880 1719-012004",
        "opening_hours": "8:00 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 19,
    "name": "Tasty Treat",
    "slug": "tasty-treat",
    "cuisine": "Fresh Pastries, Patties, Mini Pizzas & Snacks",
    "rating": 4.5,
    "reviews_count": "7.1k",
    "logo_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&auto=format&fit=crop&q=80",
    "address": "Over 50 Outlets across Dhaka",
    "locations": [
      "Dhanmondi, Dhaka",
      "Mirpur 10, Dhaka",
      "Khilgaon, Dhaka",
      "Uttara, Dhaka",
      "Mohammadpur, Dhaka",
      "Badda, Dhaka"
    ],
    "branches": [
      {
        "id": 1901,
        "restaurant_id": 19,
        "name": "Dhanmondi (Mirpur Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 10, Mirpur Road, Dhanmondi",
        "latitude": 23.743,
        "longitude": 90.381,
        "phone": "+880 1720-123001",
        "opening_hours": "8:00 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1902,
        "restaurant_id": 19,
        "name": "Khilgaon (Taltola)",
        "area": "Khilgaon, Dhaka",
        "address": "Shop 12, Taltola Market, Khilgaon",
        "latitude": 23.751,
        "longitude": 90.4225,
        "phone": "+880 1720-123002",
        "opening_hours": "8:00 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 1903,
        "restaurant_id": 19,
        "name": "Mirpur 10 (Benaroshi Roundabout)",
        "area": "Mirpur 10, Dhaka",
        "address": "Plot 3, Section 10, Mirpur",
        "latitude": 23.8068,
        "longitude": 90.3686,
        "phone": "+880 1720-123003",
        "opening_hours": "8:00 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 20,
    "name": "Cooper’s Bakery & Cafe",
    "slug": "coopers-bakery",
    "cuisine": "Traditional Black Forest Cakes, Pies & Savouries",
    "rating": 4.6,
    "reviews_count": "4.3k",
    "logo_url": "https://images.unsplash.com/photo-1557308536-ee471ef2c390?w=150&auto=format&fit=crop&q=80",
    "address": "Gulshan, Dhanmondi, Banani, Uttara, Dhaka",
    "locations": [
      "Gulshan 1, Dhaka",
      "Gulshan 2, Dhaka",
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka"
    ],
    "branches": [
      {
        "id": 2001,
        "restaurant_id": 20,
        "name": "Gulshan 1 (Gulshan Avenue)",
        "area": "Gulshan 1, Dhaka",
        "address": "Plot 15, Gulshan 1 Avenue",
        "latitude": 23.7782,
        "longitude": 90.4163,
        "phone": "+880 1721-234001",
        "opening_hours": "8:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2002,
        "restaurant_id": 20,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 58, Road 11, Block D, Banani",
        "latitude": 23.7934,
        "longitude": 90.4046,
        "phone": "+880 1721-234002",
        "opening_hours": "8:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2003,
        "restaurant_id": 20,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 67, Satmasjid Road, Dhanmondi",
        "latitude": 23.7462,
        "longitude": 90.3741,
        "phone": "+880 1721-234003",
        "opening_hours": "8:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 21,
    "name": "Burger King Bangladesh",
    "slug": "burger-king-bd",
    "cuisine": "Flame-Grilled Whopper Burgers & Crispy Onion Rings",
    "rating": 4.5,
    "reviews_count": "4.9k",
    "logo_url": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=150&auto=format&fit=crop&q=80",
    "address": "Banani, Dhanmondi, Uttara, Bashundhara, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Bashundhara, Dhaka",
      "Gulshan 1, Dhaka"
    ],
    "branches": [
      {
        "id": 2101,
        "restaurant_id": 21,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "Plot 78, Road 11, Block D, Banani",
        "latitude": 23.7939,
        "longitude": 90.4041,
        "phone": "+880 1722-345001",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2102,
        "restaurant_id": 21,
        "name": "Dhanmondi (Shimanto Shambhar)",
        "area": "Dhanmondi, Dhaka",
        "address": "Shimanto Shambhar Food Court, Dhanmondi",
        "latitude": 23.7382,
        "longitude": 90.374,
        "phone": "+880 1722-345002",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2103,
        "restaurant_id": 21,
        "name": "Uttara (Sector 7)",
        "area": "Uttara, Dhaka",
        "address": "House 18, Sector 7, Uttara",
        "latitude": 23.8683,
        "longitude": 90.3986,
        "phone": "+880 1722-345003",
        "opening_hours": "11:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2104,
        "restaurant_id": 21,
        "name": "Bashundhara R/A",
        "area": "Bashundhara, Dhaka",
        "address": "Block B, Main Road, Bashundhara R/A",
        "latitude": 23.816,
        "longitude": 90.435,
        "phone": "+880 1722-345004",
        "opening_hours": "11:00 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 22,
    "name": "Nando's Bangladesh",
    "slug": "nandos-bd",
    "cuisine": "Afro-Portuguese Flame-Grilled Peri-Peri Chicken",
    "rating": 4.6,
    "reviews_count": "3.1k",
    "logo_url": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=150&auto=format&fit=crop&q=80",
    "address": "Gulshan 2 & Dhanmondi, Dhaka",
    "locations": [
      "Gulshan 2, Dhaka",
      "Dhanmondi, Dhaka",
      "Banani, Dhaka"
    ],
    "branches": [
      {
        "id": 2201,
        "restaurant_id": 22,
        "name": "Gulshan 2 (Gulshan Avenue)",
        "area": "Gulshan 2, Dhaka",
        "address": "House 47, Road 131, Gulshan 2",
        "latitude": 23.792,
        "longitude": 90.415,
        "phone": "+880 1723-456001",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2202,
        "restaurant_id": 22,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 72, Satmasjid Road, Dhanmondi",
        "latitude": 23.7468,
        "longitude": 90.3736,
        "phone": "+880 1723-456002",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2203,
        "restaurant_id": 22,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 68, Road 11, Block D, Banani",
        "latitude": 23.7935,
        "longitude": 90.4045,
        "phone": "+880 1723-456003",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 23,
    "name": "Glazed Doughnuts",
    "slug": "glazed-doughnuts",
    "cuisine": "Artisan Doughnuts, Chilled Lattes & Coffee",
    "rating": 4.7,
    "reviews_count": "2.4k",
    "logo_url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=150&auto=format&fit=crop&q=80",
    "address": "Banani, Gulshan, Dhanmondi, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Gulshan 2, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka"
    ],
    "branches": [
      {
        "id": 2301,
        "restaurant_id": 23,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 42, Road 11, Block C, Banani",
        "latitude": 23.7933,
        "longitude": 90.4047,
        "phone": "+880 1724-567001",
        "opening_hours": "10:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2302,
        "restaurant_id": 23,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 35, Satmasjid Road, Dhanmondi",
        "latitude": 23.7472,
        "longitude": 90.3738,
        "phone": "+880 1724-567002",
        "opening_hours": "10:30 AM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2303,
        "restaurant_id": 23,
        "name": "Gulshan 2 (Pink City Mall)",
        "area": "Gulshan 2, Dhaka",
        "address": "Pink City Mall, Ground Floor, Gulshan 2",
        "latitude": 23.7924,
        "longitude": 90.4156,
        "phone": "+880 1724-567003",
        "opening_hours": "10:00 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 24,
    "name": "Cheez",
    "slug": "cheez-bangladesh",
    "cuisine": "Stuffed Crust Pizzas, Calzones & Cheesy Pastas",
    "rating": 4.6,
    "reviews_count": "3.3k",
    "logo_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=150&auto=format&fit=crop&q=80",
    "address": "Banani & Dhanmondi, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Bailey Road, Dhaka"
    ],
    "branches": [
      {
        "id": 2401,
        "restaurant_id": 24,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 61, Road 11, Block D, Banani",
        "latitude": 23.7938,
        "longitude": 90.4043,
        "phone": "+880 1725-678001",
        "opening_hours": "12:00 PM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2402,
        "restaurant_id": 24,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 49, Satmasjid Road, Dhanmondi",
        "latitude": 23.7466,
        "longitude": 90.3739,
        "phone": "+880 1725-678002",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2403,
        "restaurant_id": 24,
        "name": "Bailey Road (Bailey Star)",
        "area": "Bailey Road, Dhaka",
        "address": "Navana Bailey Star, New Bailey Road",
        "latitude": 23.7414,
        "longitude": 90.4076,
        "phone": "+880 1725-678003",
        "opening_hours": "12:00 PM – 10:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  },
  {
    "id": 25,
    "name": "Shawarma House",
    "slug": "shawarma-house",
    "cuisine": "Authentic Arabic Shawarma Wraps, Hummus & Platters",
    "rating": 4.5,
    "reviews_count": "4.0k",
    "logo_url": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=150&auto=format&fit=crop&q=80",
    "address": "Banani, Dhanmondi, Uttara, Dhaka",
    "locations": [
      "Banani, Dhaka",
      "Dhanmondi, Dhaka",
      "Uttara, Dhaka",
      "Gulshan 1, Dhaka",
      "Khilgaon, Dhaka"
    ],
    "branches": [
      {
        "id": 2501,
        "restaurant_id": 25,
        "name": "Banani (Road 11)",
        "area": "Banani, Dhaka",
        "address": "House 28, Road 11, Block F, Banani",
        "latitude": 23.7931,
        "longitude": 90.4049,
        "phone": "+880 1726-789001",
        "opening_hours": "11:30 AM – 11:30 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2502,
        "restaurant_id": 25,
        "name": "Dhanmondi (Satmasjid Road)",
        "area": "Dhanmondi, Dhaka",
        "address": "House 81, Satmasjid Road, Dhanmondi",
        "latitude": 23.7471,
        "longitude": 90.3734,
        "phone": "+880 1726-789002",
        "opening_hours": "11:30 AM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      },
      {
        "id": 2503,
        "restaurant_id": 25,
        "name": "Khilgaon (Taltola)",
        "area": "Khilgaon, Dhaka",
        "address": "Plot 19, Taltola Main Road, Khilgaon",
        "latitude": 23.7514,
        "longitude": 90.4226,
        "phone": "+880 1726-789003",
        "opening_hours": "12:00 PM – 11:00 PM",
        "is_open": true,
        "platforms": {
          "pathao": true,
          "foodpanda": true,
          "foodi": true
        }
      }
    ]
  }
];

export const seedFoodItems: FoodItemSeed[] = [
  {
    "id": 1,
    "restaurant_id": 1,
    "name": "Kacchi Biryani (Mutton)",
    "category": "Bangladeshi",
    "description": "Tender chunks of spiced mutton cooked in dum with aromatic Chinigura rice, golden saffron, fried onions, and soft whole spiced potato. Served with traditional mint raita.",
    "rating": 4.8,
    "reviews_count": "2.4k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 480,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Tk 40 off w/ PATHAO40",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 495,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 50 voucher on 499+",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 470,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Special Foodi Deal",
        "is_available": true
      }
    ]
  },
  {
    "id": 2,
    "restaurant_id": 1,
    "name": "Chicken Roast with Basmati Polao",
    "category": "Bangladeshi",
    "description": "Classic wedding-style chicken roast slow-cooked in rich caramelized onion, poppy seed, and yogurt gravy, served beside aromatic ghee-infused saffron polao.",
    "rating": 4.7,
    "reviews_count": "1.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 360,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Free delivery over ৳500",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 375,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 350,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Flat 10% off",
        "is_available": true
      }
    ]
  },
  {
    "id": 3,
    "restaurant_id": 1,
    "name": "Shahi Borhani (1 Litre)",
    "category": "Bangladeshi",
    "description": "Thick, creamy digestive yogurt drink whisked with fresh coriander, mint leaves, roasted cumin, black salt, and hot green chillies.",
    "rating": 4.9,
    "reviews_count": "890",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 180,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Chilled sealed bottle",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 190,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Addon discount",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 175,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best drink value",
        "is_available": true
      }
    ]
  },
  {
    "id": 4,
    "restaurant_id": 1,
    "name": "Mutton Jali Kebab (4 pcs)",
    "category": "Bangladeshi",
    "description": "Minced mutton patties spiced with garam masala, coated in delicate crispy egg-netting (jali), and deep-fried to golden perfection.",
    "rating": 4.7,
    "reviews_count": "640",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 240,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Served with mint dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 250,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Hot box packing",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 230,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 5,
    "restaurant_id": 1,
    "name": "Special Shahi Firni",
    "category": "Bangladeshi",
    "description": "Slow-cooked rice pudding enriched with condensed milk, cardamom, saffron strands, and garnished with chopped pistachios and almonds.",
    "rating": 4.8,
    "reviews_count": "780",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 110,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Clay pot serving",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 120,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Sweet deal",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 105,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Traditional dessert",
        "is_available": true
      }
    ]
  },
  {
    "id": 6,
    "restaurant_id": 2,
    "name": "Basmati Mutton Kacchi Biryani",
    "category": "Bangladeshi",
    "description": "Fragrant long-grain aged Basmati rice layered with succulent pieces of marinated mutton, baby potatoes, dried plums (alubukhara), and saffron-infused ghee.",
    "rating": 4.8,
    "reviews_count": "3.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 490,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Special packaging",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 480,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 45 off w/ KBDEAL",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 475,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Direct restaurant rate",
        "is_available": true
      }
    ]
  },
  {
    "id": 7,
    "restaurant_id": 2,
    "name": "Old Dhaka Beef Tehari",
    "category": "Bangladeshi",
    "description": "Aromatic Chinigura rice sautéed in pure mustard oil with tender cubes of boneless beef, green chillies, and secret tehari masala.",
    "rating": 4.7,
    "reviews_count": "1.9k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 290,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes cucumber salad",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 299,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 280,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Old Dhaka classic",
        "is_available": true
      }
    ]
  },
  {
    "id": 8,
    "restaurant_id": 2,
    "name": "Shahi Chicken Roast with Polao",
    "category": "Bangladeshi",
    "description": "Tender quarter chicken leg glazed in thick caramelized almond-onion paste with whole garam masala, paired with fragrant Basmati rice polao.",
    "rating": 4.6,
    "reviews_count": "890",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 340,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Hot box packing",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 350,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Special combo price",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 330,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 9,
    "restaurant_id": 2,
    "name": "Kacchi Bhai Shahi Borhani (500ml)",
    "category": "Bangladeshi",
    "description": "Rich curd blended with black pepper, crushed green chillies, mint, and toasted cumin. The quintessential biryani accompaniment.",
    "rating": 4.8,
    "reviews_count": "1.2k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 95,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Chilled bottle",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 100,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Addon deal",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 90,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best price",
        "is_available": true
      }
    ]
  },
  {
    "id": 10,
    "restaurant_id": 3,
    "name": "Beef Cheese Blast Burger",
    "category": "Burgers",
    "description": "Thick double beef patty stuffed with molten mozzarella and sharp cheddar, griddle-smashed with caramelized onions, tangy pickles, and house secret sauce on a toasted brioche bun.",
    "rating": 4.8,
    "reviews_count": "3.2k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 360,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Tk 35 off w/ CHILLOX35",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 375,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery over ৳350",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 350,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 11,
    "restaurant_id": 3,
    "name": "Smoky Naga Chicken Burger",
    "category": "Burgers",
    "description": "Crispy fried whole chicken breast drenched in infamous Sylheti Naga Morich chilli sauce, topped with crunchy shredded lettuce, melted cheese, and creamy mayo.",
    "rating": 4.7,
    "reviews_count": "2.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 320,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Super spicy fan favourite",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 330,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro exclusive",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 310,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best value",
        "is_available": true
      }
    ]
  },
  {
    "id": 12,
    "restaurant_id": 3,
    "name": "Loaded Cheesy French Fries",
    "category": "Fast Food",
    "description": "Golden crispy skin-on fries generously smothered in warm cheddar cheese sauce, crispy beef bacon bits, and jalapeño slices.",
    "rating": 4.6,
    "reviews_count": "1.4k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 190,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Great side dish",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 200,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Combo savings",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 185,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 13,
    "restaurant_id": 3,
    "name": "Buffalo Naga Wings (6 pcs)",
    "category": "Fast Food",
    "description": "Deep fried chicken wings tossed in hot, zesty buffalo glaze spiked with real Naga jolokia pepper and served with cooling ranch dip.",
    "rating": 4.7,
    "reviews_count": "920",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 260,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes ranch dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 270,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery addon",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 250,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Crispy hot",
        "is_available": true
      }
    ]
  },
  {
    "id": 14,
    "restaurant_id": 4,
    "name": "Madame Lucy Gourmet Burger",
    "category": "Burgers",
    "description": "Madchef's iconic burger with a molten cheese-stuffed beef patty, crispy beef bacon, sautéed balsamic mushrooms, caramelized onions, and signature Mad sauce on a potato bun.",
    "rating": 4.7,
    "reviews_count": "2.5k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 430,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Chef special",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 440,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 50 off over ৳450",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 420,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Lowest item rate",
        "is_available": true
      }
    ]
  },
  {
    "id": 15,
    "restaurant_id": 4,
    "name": "Crispy Fried Chicken Momos (6 pcs)",
    "category": "Asian",
    "description": "Golden pan-crisped dumplings packed with seasoned minced chicken, ginger, and scallions, served with spicy fire-roasted Sichuan dipping sauce.",
    "rating": 4.8,
    "reviews_count": "1.7k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 270,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Hot appetizer deal",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 280,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Fast delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 260,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 16,
    "restaurant_id": 4,
    "name": "Gyro Loaded Steak Fries",
    "category": "Fast Food",
    "description": "Crispy thick-cut steak fries loaded with sliced spiced chicken gyro meat, melted mozzarella, garlic mayo, and smoky BBQ sauce.",
    "rating": 4.6,
    "reviews_count": "890",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 290,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Heavy loaded portion",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 300,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 280,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Great value",
        "is_available": true
      }
    ]
  },
  {
    "id": 17,
    "restaurant_id": 5,
    "name": "Monster Beef Burger",
    "category": "Burgers",
    "description": "Two 150g prime flame-grilled beef patties layered with double American cheddar, sautéed mushrooms, caramelized onions, and signature Takeout smokey BBQ mayo.",
    "rating": 4.7,
    "reviews_count": "3.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 440,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Free soft drink addon",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 450,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 40 off w/ TAKEOUT40",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 430,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 18,
    "restaurant_id": 5,
    "name": "Original Beef with Melted Cheese",
    "category": "Burgers",
    "description": "The classic American burger that started it all in Dhaka: seasoned ground beef patty, melted cheddar, lettuce, tomatoes, and house burger spread.",
    "rating": 4.6,
    "reviews_count": "2.3k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 290,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Classic comfort food",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 300,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Fast delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 280,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Lowest price",
        "is_available": true
      }
    ]
  },
  {
    "id": 19,
    "restaurant_id": 5,
    "name": "Twister Cheesy Potato Wedges",
    "category": "Fast Food",
    "description": "Crispy seasoned spiral potato wedges smothered in warm nacho cheese sauce and dusted with smoked paprika.",
    "rating": 4.5,
    "reviews_count": "1.1k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 180,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Crispy & hot",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 190,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 175,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 20,
    "restaurant_id": 6,
    "name": "Detroit Deep Dish Pepperoni",
    "category": "Pizza",
    "description": "Thick, airy focaccia-like crust baked in authentic steel pans with caramelized crispy cheese corners, marinara stripes, and cupped beef pepperoni.",
    "rating": 4.8,
    "reviews_count": "1.8k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 890,
        "delivery_fee": 50,
        "platform_fee": 5,
        "eta": "40–50 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Special insulated box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 920,
        "delivery_fee": 35,
        "platform_fee": 7,
        "eta": "35–45 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 80 off over ৳850",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 870,
        "delivery_fee": 40,
        "platform_fee": 0,
        "eta": "40–50 min",
        "url": "https://foodibd.com/",
        "discount_label": "Lowest crust price",
        "is_available": true
      }
    ]
  },
  {
    "id": 21,
    "restaurant_id": 6,
    "name": "Quattro Formaggi (4 Cheese Pizza)",
    "category": "Pizza",
    "description": "Artisan Neapolitan style hand-stretched crust topped with rich Fior di Latte mozzarella, Gorgonzola, aged Parmesan, and velvety Ricotta cheese with a drizzle of honey.",
    "rating": 4.7,
    "reviews_count": "940",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 790,
        "delivery_fee": 50,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Gourmet cheese blend",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 810,
        "delivery_fee": 35,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 770,
        "delivery_fee": 40,
        "platform_fee": 0,
        "eta": "35–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳40",
        "is_available": true
      }
    ]
  },
  {
    "id": 22,
    "restaurant_id": 6,
    "name": "Cheesy Stuffed Garlic Bread",
    "category": "Fast Food",
    "description": "Freshly baked dough folded with roasted garlic herb butter and oozing melted mozzarella cheese, served with marinara dipping sauce.",
    "rating": 4.6,
    "reviews_count": "680",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 260,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes marinara dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 270,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 250,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best appetizer",
        "is_available": true
      }
    ]
  },
  {
    "id": 23,
    "restaurant_id": 7,
    "name": "Classic BBQ Chicken Pan Pizza",
    "category": "Pizza",
    "description": "Famous golden crust pan pizza loaded with BBQ glazed shredded chicken, diced red onions, bell peppers, and 100% real mozzarella cheese.",
    "rating": 4.6,
    "reviews_count": "3.7k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 680,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Special meal deal",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 699,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 60 off w/ HUT60",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 660,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "35–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳40",
        "is_available": true
      }
    ]
  },
  {
    "id": 24,
    "restaurant_id": 7,
    "name": "Creamy Chicken Alfredo Baked Pasta",
    "category": "Pizza",
    "description": "Penne pasta enveloped in velvety rich white garlic Alfredo cream sauce, tender chicken strips, and oven-baked under a melted cheese crust.",
    "rating": 4.5,
    "reviews_count": "1.4k",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 360,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Oven fresh pasta",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 375,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 350,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Hot delivery",
        "is_available": true
      }
    ]
  },
  {
    "id": 25,
    "restaurant_id": 8,
    "name": "Char-grilled Beef Boti Kebab",
    "category": "Indian",
    "description": "Tender beef cubes marinated overnight in raw papaya, mustard oil, and Star Kabab's signature spices, skewered and charred over live charcoal.",
    "rating": 4.7,
    "reviews_count": "4.8k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 220,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Dhaka heritage kebab",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 230,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Fast delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 210,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 26,
    "restaurant_id": 8,
    "name": "Star Special Butter Naan (2 pcs)",
    "category": "Indian",
    "description": "Fluffy leavened clay oven bread brushed generously with pure butter, perfect for pairing with seekh or boti kebabs.",
    "rating": 4.6,
    "reviews_count": "2.1k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 80,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Fresh tandoor bake",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 90,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Great addon",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 75,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best value",
        "is_available": true
      }
    ]
  },
  {
    "id": 27,
    "restaurant_id": 8,
    "name": "Royal Dhaka Special Falooda",
    "category": "Cafe & Desserts",
    "description": "Chilled dessert layered with rose syrup, vermicelli, sabja basil seeds, condensed milk, diced fruits, and topped with scoops of vanilla and malai ice cream.",
    "rating": 4.8,
    "reviews_count": "3.2k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 180,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Chilled thermal cup",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 190,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 170,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 28,
    "restaurant_id": 9,
    "name": "Spicy Chicken Miso Ramen",
    "category": "Asian",
    "description": "Slow-simmered rich chicken bone broth infused with red miso, springy wheat noodles, charred chicken chashu, ajitsuke tamago (marinated egg), scallions, and roasted chili oil.",
    "rating": 4.8,
    "reviews_count": "1.4k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 450,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Broth separated for delivery",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 465,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 40 off w/ RAMEN40",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 435,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Authentic Tokyo recipe",
        "is_available": true
      }
    ]
  },
  {
    "id": 29,
    "restaurant_id": 9,
    "name": "Salmon Teriyaki Bento Box",
    "category": "Asian",
    "description": "Glazed Norwegian salmon fillet in sweet savory teriyaki sauce, served with Japanese steamed rice, vegetable gyoza, tamagoyaki omelette, and pickled ginger.",
    "rating": 4.7,
    "reviews_count": "870",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 680,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Premium bento box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 699,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 660,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "35–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳40",
        "is_available": true
      }
    ]
  },
  {
    "id": 30,
    "restaurant_id": 10,
    "name": "Paneer Butter Masala",
    "category": "Indian",
    "description": "Tender cubes of fresh cottage cheese simmered in a rich, buttery tomato sauce perfumed with dried fenugreek leaves (kasuri methi) and aromatic spices.",
    "rating": 4.7,
    "reviews_count": "1.9k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 360,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "100% pure vegetarian",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 375,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 35 off coupon",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 350,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 31,
    "restaurant_id": 10,
    "name": "Amritsari Chana Bhature",
    "category": "Indian",
    "description": "Spicy dark chickpeas cooked in authentic Punjabi spices, accompanied by two giant fluffy deep-fried bhaturas, pickled onions, and mint chutney.",
    "rating": 4.8,
    "reviews_count": "1.6k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 240,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Fresh hot bhature",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 250,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 230,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 32,
    "restaurant_id": 11,
    "name": "Alkaderia Special Mutton Biryani",
    "category": "Bangladeshi",
    "description": "Old Dhaka style aromatic spiced biryani cooked with generous tender cuts of mutton, boiled egg, spiced potato, and served with tangy cucumber salad.",
    "rating": 4.7,
    "reviews_count": "4.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 380,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Shera Deal on Pathao",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 395,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 40 off w/ ALKAD40",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 370,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 33,
    "restaurant_id": 11,
    "name": "Beef Bhuna Khichuri Platter",
    "category": "Bangladeshi",
    "description": "Comforting yellow lentil and Chinigura rice khichuri cooked with mustard oil, served with richly spiced beef bhuna, fried eggplant, and mango pickle.",
    "rating": 4.8,
    "reviews_count": "3.5k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 340,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Heavy hearty meal",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 350,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery over ৳350",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 330,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 34,
    "restaurant_id": 12,
    "name": "Classic Crispy Fried Chicken (4 pcs)",
    "category": "Fast Food",
    "description": "Bangladesh's beloved crispy fried chicken: marinated overnight in 11 herbs and spices, pressure-fried for extra crunch outside and juicy tenderness inside.",
    "rating": 4.6,
    "reviews_count": "3.8k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 380,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes sweet chili dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 390,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 35 off voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 370,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 35,
    "restaurant_id": 12,
    "name": "Spicy Zinger Chicken Burger",
    "category": "Burgers",
    "description": "Extra crispy chicken fillet tossed in spicy seasoning, layered with creamy mayonnaise and shredded lettuce on a soft sesame seed bun.",
    "rating": 4.5,
    "reviews_count": "2.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 240,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Quick bite favorite",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 250,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 235,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "20–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 36,
    "restaurant_id": 13,
    "name": "Grilled Black Pepper Chicken Steak",
    "category": "Asian",
    "description": "Tender boneless chicken thigh grilled to perfection and smothered in a rich crushed black peppercorn sauce, served with French fries and buttered garden vegetables.",
    "rating": 4.7,
    "reviews_count": "1.9k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 580,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Steak dinner deal",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 595,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 50 off over ৳500",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 565,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳30",
        "is_available": true
      }
    ]
  },
  {
    "id": 37,
    "restaurant_id": 13,
    "name": "Chocolate Indulgence Cake Slice",
    "category": "Cafe & Desserts",
    "description": "Secret Recipe's signature decadent creation: alternating layers of rich Belgian dark chocolate mousse and white chocolate cream on moist chocolate sponge.",
    "rating": 4.9,
    "reviews_count": "2.8k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 360,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Carefully chilled pastry box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 370,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 350,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 38,
    "restaurant_id": 14,
    "name": "Hakka Chili Garlic Noodles",
    "category": "Asian",
    "description": "Wok-tossed handmade noodles stir-fried with shredded chicken, crunchy scallions, bell peppers, fresh garlic, and spicy fiery Hakka chili oil.",
    "rating": 4.8,
    "reviews_count": "2.1k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 340,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Hot wok box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 350,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 35 off voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 330,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 39,
    "restaurant_id": 14,
    "name": "Bangkok Fire Prawns",
    "category": "Asian",
    "description": "Jumbo king prawns flash-fried and glazed in sweet, tangy Thai chili garlic sauce with fresh basil leaves and toasted sesame seeds.",
    "rating": 4.7,
    "reviews_count": "1.4k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 520,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Chef signature seafood",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 535,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery over ৳500",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 510,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 40,
    "restaurant_id": 15,
    "name": "Double Beef Cheese Blast Burger",
    "category": "Burgers",
    "description": "Twin grilled beef patties bursting with molten cheddar, caramelized onions, jalapeños, and smoky BBQ sauce on a toasted seeded bun.",
    "rating": 4.6,
    "reviews_count": "2.7k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 320,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Student favourite deal",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 330,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Fast delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 310,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 41,
    "restaurant_id": 16,
    "name": "Heritage Mutton Kacchi Biryani",
    "category": "Bangladeshi",
    "description": "The historical wedding biryani of Dhaka: large tender pieces of mutton layered with Chinigura rice, fried onions, pure ghee, and slow-cooked in traditional copper degchi.",
    "rating": 4.7,
    "reviews_count": "3.9k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 470,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes egg & potato",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 485,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 45 off voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 460,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳25",
        "is_available": true
      }
    ]
  },
  {
    "id": 42,
    "restaurant_id": 16,
    "name": "Traditional Shahi Beef Rezala",
    "category": "Bangladeshi",
    "description": "Tender beef shank cuts cooked slowly in rich aromatic white gravy of cashew nuts, poppy seeds, yogurt, and whole spices.",
    "rating": 4.6,
    "reviews_count": "1.5k",
    "is_popular": false,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 310,
        "delivery_fee": 40,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Pairs best with polao",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 320,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 300,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 43,
    "restaurant_id": 17,
    "name": "Old Dhaka Mustard Oil Beef Tehari",
    "category": "Bangladeshi",
    "description": "Small succulent cubes of marinated beef cooked with pure cold-pressed mustard oil, green chillies, and fragrant Chinigura rice.",
    "rating": 4.8,
    "reviews_count": "3.2k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 260,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Old Dhaka authentic",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 270,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 30 off voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 250,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Lowest tehari price",
        "is_available": true
      }
    ]
  },
  {
    "id": 44,
    "restaurant_id": 18,
    "name": "Artisan Cold Brew Blend (350ml)",
    "category": "Cafe & Desserts",
    "description": "Single-origin Arabica beans steeped cold for 18 hours to yield a smooth, naturally sweet, low-acid iced coffee with notes of dark cocoa and caramel.",
    "rating": 4.9,
    "reviews_count": "2.1k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 240,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Sealed glass bottle",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 250,
        "delivery_fee": 20,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 235,
        "delivery_fee": 25,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 45,
    "restaurant_id": 18,
    "name": "Giant Glazed Cinnamon Roll",
    "category": "Cafe & Desserts",
    "description": "Soft, warm spiral yeast dough layered with aromatic cinnamon sugar butter and topped with decadent cream cheese frosting glaze.",
    "rating": 4.8,
    "reviews_count": "1.8k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 220,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Bakery fresh daily",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 230,
        "delivery_fee": 20,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Coffee addon special",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 215,
        "delivery_fee": 25,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 46,
    "restaurant_id": 19,
    "name": "Crispy Chicken Patty (2 pcs)",
    "category": "Fast Food",
    "description": "Golden puff pastry with hundreds of flaky buttery layers, filled with savory spiced shredded chicken, onions, and black pepper.",
    "rating": 4.6,
    "reviews_count": "4.5k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1557308536-ee471ef2c390?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 110,
        "delivery_fee": 30,
        "platform_fee": 5,
        "eta": "15–25 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Dhaka tea-time snack",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 115,
        "delivery_fee": 20,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Fast delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 105,
        "delivery_fee": 25,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Best budget pick",
        "is_available": true
      }
    ]
  },
  {
    "id": 47,
    "restaurant_id": 20,
    "name": "Classic Black Forest Cake Slice",
    "category": "Cafe & Desserts",
    "description": "Layers of moist chocolate sponge soaked with cherry syrup, layered with tart red cherries and freshly whipped vanilla cream, covered in dark chocolate shavings.",
    "rating": 4.8,
    "reviews_count": "2.9k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 195,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Carefully packed slice",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 205,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 190,
        "delivery_fee": 25,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Heritage recipe",
        "is_available": true
      }
    ]
  },
  {
    "id": 48,
    "restaurant_id": 21,
    "name": "Whopper with Cheese (Flame-Grilled)",
    "category": "Burgers",
    "description": "100% flame-grilled juicy beef patty topped with melted American cheese, ripe tomatoes, crisp lettuce, creamy mayonnaise, ketchup, crunchy pickles, and sliced white onions on a toasted sesame seed bun.",
    "rating": 4.7,
    "reviews_count": "3.6k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 490,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "25–35 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Flame-grilled taste",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 510,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 50 off w/ BK50",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 480,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "25–40 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳30",
        "is_available": true
      }
    ]
  },
  {
    "id": 49,
    "restaurant_id": 21,
    "name": "Golden Crispy Onion Rings",
    "category": "Fast Food",
    "description": "Thick-cut fresh sweet onion slices battered in seasoned golden breadcrumbs and fried to crispy perfection, served with zesty sauce.",
    "rating": 4.5,
    "reviews_count": "1.2k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 190,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Crunchy favorite",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 200,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Combo add-on",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 185,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳15",
        "is_available": true
      }
    ]
  },
  {
    "id": 50,
    "restaurant_id": 22,
    "name": "Peri-Peri Flame-Grilled 1/4 Chicken",
    "category": "Fast Food",
    "description": "Fresh chicken quarter marinated for 24 hours in African Bird's Eye chili, fresh lemons, and garlic, then flame-grilled with your choice of Peri-Peri heat basting.",
    "rating": 4.8,
    "reviews_count": "2.4k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 495,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "30–40 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes 1 Peri dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 515,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "25–35 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 40 off voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 485,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "30–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳30",
        "is_available": true
      }
    ]
  },
  {
    "id": 51,
    "restaurant_id": 23,
    "name": "Belgian Chocolate Hazelnut Ganache Doughnut",
    "category": "Cafe & Desserts",
    "description": "Fluffy yeast-raised artisan doughnut dipped in silky Belgian dark chocolate ganache, sprinkled with toasted crushed hazelnuts.",
    "rating": 4.8,
    "reviews_count": "1.9k",
    "is_popular": true,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 160,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Freshly glazed box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 170,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "15–25 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 155,
        "delivery_fee": 25,
        "platform_fee": 0,
        "eta": "20–30 min",
        "url": "https://foodibd.com/",
        "discount_label": "Sweet deal",
        "is_available": true
      }
    ]
  },
  {
    "id": 52,
    "restaurant_id": 24,
    "name": "Deep Dish Pepperoni Overload Pizza",
    "category": "Pizza",
    "description": "Loaded deep pan pie with crispy golden cheese crust edges, thick marinara sauce, double beef pepperoni, and endless melted mozzarella pull.",
    "rating": 4.7,
    "reviews_count": "2.3k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 780,
        "delivery_fee": 45,
        "platform_fee": 5,
        "eta": "35–45 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Cheesy thermal box",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 799,
        "delivery_fee": 30,
        "platform_fee": 7,
        "eta": "30–40 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Tk 60 off w/ CHEEZ60",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 760,
        "delivery_fee": 35,
        "platform_fee": 0,
        "eta": "35–45 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳39",
        "is_available": true
      }
    ]
  },
  {
    "id": 53,
    "restaurant_id": 25,
    "name": "Special Beef Shawarma in Fresh Saj",
    "category": "Fast Food",
    "description": "Tender shaved spiced beef wrapped in warm Saj flatbread with Lebanese toum garlic sauce, crunchy pickled cucumbers, and crispy fries inside.",
    "rating": 4.7,
    "reviews_count": "2.8k",
    "is_popular": true,
    "is_veg": false,
    "image_url": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 260,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "Includes extra garlic dip",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 270,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Pandapro free delivery",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 250,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  },
  {
    "id": 54,
    "restaurant_id": 25,
    "name": "Golden Crispy Falafel Platter",
    "category": "Vegetarian",
    "description": "Authentic spiced chickpea and herb fritters fried until golden brown, served with smooth tahini dip, warm pita pockets, and pickled turnips.",
    "rating": 4.6,
    "reviews_count": "1.1k",
    "is_popular": false,
    "is_veg": true,
    "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
    "platforms": [
      {
        "platform_name": "Pathao Food",
        "item_price": 220,
        "delivery_fee": 35,
        "platform_fee": 5,
        "eta": "20–30 min",
        "url": "https://food.pathao.com/",
        "discount_label": "100% vegetarian",
        "is_available": true
      },
      {
        "platform_name": "foodpanda",
        "item_price": 230,
        "delivery_fee": 25,
        "platform_fee": 7,
        "eta": "20–30 min",
        "url": "https://www.foodpanda.com.bd/",
        "discount_label": "Free delivery voucher",
        "is_available": true
      },
      {
        "platform_name": "Foodi",
        "item_price": 210,
        "delivery_fee": 30,
        "platform_fee": 0,
        "eta": "25–35 min",
        "url": "https://foodibd.com/",
        "discount_label": "Save ৳20",
        "is_available": true
      }
    ]
  }
];

export const seedCoupons: CouponSeed[] = [
  {
    "id": 1,
    "platform_name": "foodpanda",
    "code": "FPPROMO",
    "discount_type": "fixed",
    "discount_value": 50,
    "min_order": 300,
    "description": "৳50 off on orders over ৳300 on foodpanda BD",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 2,
    "platform_name": "All",
    "code": "BKASH25",
    "discount_type": "percentage",
    "discount_value": 20,
    "min_order": 250,
    "max_discount": 70,
    "description": "20% discount (up to ৳70) when paying with bKash",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 3,
    "platform_name": "Pathao Food",
    "code": "FREEDEL",
    "discount_type": "free_delivery",
    "discount_value": 45,
    "min_order": 399,
    "description": "Free delivery on orders over ৳399 on Pathao Food",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 4,
    "platform_name": "Foodi",
    "code": "FOODIFIRST",
    "discount_type": "fixed",
    "discount_value": 60,
    "min_order": 350,
    "description": "Flat ৳60 discount on your order at Foodi BD",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 5,
    "platform_name": "All",
    "code": "NAGAD15",
    "discount_type": "percentage",
    "discount_value": 15,
    "min_order": 200,
    "max_discount": 50,
    "description": "15% discount (up to ৳50) when paying with Nagad",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 6,
    "platform_name": "Pathao Food",
    "code": "CHILLOX35",
    "discount_type": "fixed",
    "discount_value": 35,
    "min_order": 300,
    "description": "৳35 off on Chillox Burgers on Pathao Food",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 7,
    "platform_name": "foodpanda",
    "code": "PANDAPRO",
    "discount_type": "free_delivery",
    "discount_value": 30,
    "min_order": 199,
    "description": "Free delivery for Pandapro members on foodpanda",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 8,
    "platform_name": "Pathao Food",
    "code": "PATHAOCRAVE",
    "discount_type": "fixed",
    "discount_value": 40,
    "min_order": 350,
    "description": "৳40 off on Biryani & Burger cravings on Pathao Food",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 9,
    "platform_name": "Foodi",
    "code": "FOODIMEGA",
    "discount_type": "fixed",
    "discount_value": 80,
    "min_order": 600,
    "description": "Mega weekend discount: ৳80 off over ৳600 on Foodi BD",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  },
  {
    "id": 10,
    "platform_name": "All",
    "code": "DHAKA50",
    "discount_type": "fixed",
    "discount_value": 50,
    "min_order": 400,
    "description": "৳50 off for any Dhaka foodie across all platforms",
    "is_active": true,
    "expires_at": "2026-12-31T23:59:59Z"
  }
];
