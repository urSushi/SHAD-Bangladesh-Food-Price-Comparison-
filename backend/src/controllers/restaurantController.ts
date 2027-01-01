import { Request, Response } from "express";
import { db } from "../config/db.js";

export const DHAKA_AREAS_COORDS: Record<string, { lat: number; lng: number }> = {
  // Central & South-Central Dhaka
  "Dhanmondi, Dhaka": { lat: 23.7461, lng: 90.3742 },
  "Lalmatia, Dhaka": { lat: 23.7530, lng: 90.3690 },
  "Kalabagan, Dhaka": { lat: 23.7485, lng: 90.3800 },
  "Panthapath, Dhaka": { lat: 23.7510, lng: 90.3870 },
  "Green Road, Dhaka": { lat: 23.7495, lng: 90.3840 },
  "Karwan Bazar, Dhaka": { lat: 23.7535, lng: 90.3920 },
  "Farmgate, Dhaka": { lat: 23.7580, lng: 90.3885 },
  "Tejgaon, Dhaka": { lat: 23.7600, lng: 90.3980 },
  "Tejgaon Industrial Area, Dhaka": { lat: 23.7660, lng: 90.4020 },
  "Shahbagh, Dhaka": { lat: 23.7380, lng: 90.3955 },
  "Elephant Road, Dhaka": { lat: 23.7390, lng: 90.3860 },
  "New Market, Dhaka": { lat: 23.7335, lng: 90.3840 },
  "Nilkhet, Dhaka": { lat: 23.7320, lng: 90.3865 },
  "Dhaka University Campus, Dhaka": { lat: 23.7300, lng: 90.3920 },
  "Hatirpool, Dhaka": { lat: 23.7430, lng: 90.3880 },
  "Kanthalbagan, Dhaka": { lat: 23.7505, lng: 90.3885 },

  // Diplomatic & North-East Dhaka
  "Gulshan 1, Dhaka": { lat: 23.7780, lng: 90.4160 },
  "Gulshan 2, Dhaka": { lat: 23.7925, lng: 90.4150 },
  "Banani, Dhaka": { lat: 23.7937, lng: 90.4043 },
  "Banani DOHS, Dhaka": { lat: 23.7980, lng: 90.4010 },
  "Baridhara, Dhaka": { lat: 23.7985, lng: 90.4210 },
  "Baridhara DOHS, Dhaka": { lat: 23.8110, lng: 90.4130 },
  "Bashundhara R/A, Dhaka": { lat: 23.8160, lng: 90.4350 },
  "Bashundhara, Dhaka": { lat: 23.8160, lng: 90.4350 },
  "Bhatara, Dhaka": { lat: 23.8050, lng: 90.4320 },
  "Niketan, Dhaka": { lat: 23.7740, lng: 90.4120 },
  "Mohakhali, Dhaka": { lat: 23.7770, lng: 90.4020 },
  "Mohakhali DOHS, Dhaka": { lat: 23.7800, lng: 90.3940 },

  // North Dhaka / Airport / Suburbs
  "Uttara, Dhaka": { lat: 23.8680, lng: 90.3990 },
  "Uttara (Sector 1-10), Dhaka": { lat: 23.8680, lng: 90.3990 },
  "Uttara (Sector 11-18), Dhaka": { lat: 23.8760, lng: 90.3880 },
  "Diabari (Uttara), Dhaka": { lat: 23.8820, lng: 90.3750 },
  "Airport Area, Dhaka": { lat: 23.8510, lng: 90.4080 },
  "Ashkona, Dhaka": { lat: 23.8550, lng: 90.4150 },
  "Khilkhet, Dhaka": { lat: 23.8310, lng: 90.4180 },
  "Nikunja 1, Dhaka": { lat: 23.8290, lng: 90.4150 },
  "Nikunja 2, Dhaka": { lat: 23.8340, lng: 90.4190 },
  "Kuril, Dhaka": { lat: 23.8190, lng: 90.4200 },
  "Cantonment, Dhaka": { lat: 23.8150, lng: 90.3980 },
  "Kafrul, Dhaka": { lat: 23.7980, lng: 90.3850 },
  "Dakshinkhan, Dhaka": { lat: 23.8620, lng: 90.4230 },
  "Uttarkhan, Dhaka": { lat: 23.8740, lng: 90.4280 },
  "Purbachal, Dhaka": { lat: 23.8400, lng: 90.4900 },

  // Mirpur & North-West Dhaka
  "Mirpur 1, Dhaka": { lat: 23.7950, lng: 90.3530 },
  "Mirpur 2, Dhaka": { lat: 23.8040, lng: 90.3580 },
  "Mirpur 6, Dhaka": { lat: 23.8120, lng: 90.3620 },
  "Mirpur 10, Dhaka": { lat: 23.8069, lng: 90.3687 },
  "Mirpur 11, Dhaka": { lat: 23.8190, lng: 90.3660 },
  "Mirpur 12, Dhaka": { lat: 23.8280, lng: 90.3640 },
  "Mirpur 13, Dhaka": { lat: 23.8100, lng: 90.3750 },
  "Mirpur 14, Dhaka": { lat: 23.8020, lng: 90.3860 },
  "Mirpur DOHS, Dhaka": { lat: 23.8350, lng: 90.3720 },
  "Pallabi, Dhaka": { lat: 23.8220, lng: 90.3620 },
  "Rupnagar, Dhaka": { lat: 23.8200, lng: 90.3550 },
  "Senpara Parbata, Dhaka": { lat: 23.8010, lng: 90.3720 },
  "Kazipara, Dhaka": { lat: 23.7950, lng: 90.3720 },
  "Shewrapara, Dhaka": { lat: 23.7870, lng: 90.3750 },
  "Agargaon, Dhaka": { lat: 23.7780, lng: 90.3780 },
  "Ibrahimpur, Dhaka": { lat: 23.7940, lng: 90.3870 },

  // West Dhaka
  "Mohammadpur, Dhaka": { lat: 23.7580, lng: 90.3620 },
  "Adabor, Dhaka": { lat: 23.7680, lng: 90.3570 },
  "Shyamoli, Dhaka": { lat: 23.7710, lng: 90.3670 },
  "Kalyanpur, Dhaka": { lat: 23.7790, lng: 90.3590 },
  "Ring Road, Dhaka": { lat: 23.7650, lng: 90.3650 },
  "Salimullah Road, Dhaka": { lat: 23.7550, lng: 90.3640 },
  "Zafrabad, Dhaka": { lat: 23.7470, lng: 90.3600 },
  "Bosila, Dhaka": { lat: 23.7480, lng: 90.3420 },
  "Hazaribagh, Dhaka": { lat: 23.7340, lng: 90.3680 },
  "Rayer Bazar, Dhaka": { lat: 23.7410, lng: 90.3620 },

  // East & North-East Dhaka
  "Badda, Dhaka": { lat: 23.7805, lng: 90.4267 },
  "Middle Badda, Dhaka": { lat: 23.7840, lng: 90.4270 },
  "North Badda, Dhaka": { lat: 23.7920, lng: 90.4280 },
  "South Badda, Dhaka": { lat: 23.7760, lng: 90.4250 },
  "Rampura, Dhaka": { lat: 23.7610, lng: 90.4215 },
  "Banasree, Dhaka": { lat: 23.7620, lng: 90.4350 },
  "Aftabnagar, Dhaka": { lat: 23.7680, lng: 90.4380 },
  "Khilgaon, Dhaka": { lat: 23.7512, lng: 90.4225 },
  "Goran, Dhaka": { lat: 23.7520, lng: 90.4320 },
  "Basabo, Dhaka": { lat: 23.7430, lng: 90.4290 },
  "Mugda, Dhaka": { lat: 23.7310, lng: 90.4310 },
  "Madhubagh, Dhaka": { lat: 23.7620, lng: 90.4120 },
  "Maghbazar, Dhaka": { lat: 23.7490, lng: 90.4030 },
  "Eskaton, Dhaka": { lat: 23.7450, lng: 90.3980 },
  "Shiddheshwari, Dhaka": { lat: 23.7440, lng: 90.4100 },

  // Old Dhaka (Puran Dhaka) & South Dhaka
  "Bailey Road, Dhaka": { lat: 23.7410, lng: 90.4080 },
  "Shantinagar, Dhaka": { lat: 23.7430, lng: 90.4120 },
  "Kakrail, Dhaka": { lat: 23.7380, lng: 90.4080 },
  "Malibagh, Dhaka": { lat: 23.7500, lng: 90.4140 },
  "Mouchak, Dhaka": { lat: 23.7470, lng: 90.4130 },
  "Motijheel, Dhaka": { lat: 23.7330, lng: 90.4180 },
  "Dilkusha, Dhaka": { lat: 23.7310, lng: 90.4200 },
  "Paltan, Dhaka": { lat: 23.7330, lng: 90.4120 },
  "Segunbagicha, Dhaka": { lat: 23.7340, lng: 90.4060 },
  "Bijoynagar, Dhaka": { lat: 23.7360, lng: 90.4100 },
  "Old Dhaka (Puran Dhaka), Dhaka": { lat: 23.7120, lng: 90.4030 },
  "Old Dhaka, Dhaka": { lat: 23.7120, lng: 90.4030 },
  "Lalbagh, Dhaka": { lat: 23.7190, lng: 90.3880 },
  "Chawkbazar, Dhaka": { lat: 23.7170, lng: 90.3980 },
  "Armanitola, Dhaka": { lat: 23.7160, lng: 90.4050 },
  "Nazimuddin Road, Dhaka": { lat: 23.7230, lng: 90.3990 },
  "Bangsal, Dhaka": { lat: 23.7180, lng: 90.4080 },
  "Kotwali, Dhaka": { lat: 23.7110, lng: 90.4090 },
  "Sadarghat, Dhaka": { lat: 23.7050, lng: 90.4120 },
  "Wari, Dhaka": { lat: 23.7190, lng: 90.4210 },
  "Tikatuli, Dhaka": { lat: 23.7200, lng: 90.4220 },
  "Narinda, Dhaka": { lat: 23.7150, lng: 90.4180 },
  "Luxmibazar, Dhaka": { lat: 23.7110, lng: 90.4150 },
  "Gandaria, Dhaka": { lat: 23.7070, lng: 90.4280 },
  "Sutrapur, Dhaka": { lat: 23.7100, lng: 90.4180 },
  "Jatrabari, Dhaka": { lat: 23.7120, lng: 90.4350 },
  "Sayedabad, Dhaka": { lat: 23.7180, lng: 90.4280 },
  "Dhalpur, Dhaka": { lat: 23.7150, lng: 90.4320 },
  "Shonir Akhra, Dhaka": { lat: 23.7050, lng: 90.4480 },
  "Rayerbag, Dhaka": { lat: 23.7000, lng: 90.4550 },
  "Jurain, Dhaka": { lat: 23.6980, lng: 90.4350 },
  "Postogola, Dhaka": { lat: 23.6920, lng: 90.4310 },
  "Shyampur, Dhaka": { lat: 23.6910, lng: 90.4380 },
  "Demra, Dhaka": { lat: 23.7180, lng: 90.4950 },
  "Matuail, Dhaka": { lat: 23.7080, lng: 90.4680 },
  "Kamrangirchar, Dhaka": { lat: 23.7150, lng: 90.3700 },
  "Keraniganj, Dhaka": { lat: 23.6950, lng: 90.3920 },
  "Savar, Dhaka": { lat: 23.8440, lng: 90.2580 },
};

export function calculateHaversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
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

export async function getRestaurants(req: Request, res: Response): Promise<void> {
  try {
    const { search, location, lat, lng } = req.query;
    const store = db.getStore();

    let userLat: number | null = lat ? parseFloat(lat as string) : null;
    let userLng: number | null = lng ? parseFloat(lng as string) : null;

    if ((userLat === null || userLng === null) && location && typeof location === "string") {
      const coords = DHAKA_AREAS_COORDS[location];
      if (coords) {
        userLat = coords.lat;
        userLng = coords.lng;
      }
    }

    let restaurants = store.restaurants.map((r: any) => {
      const dishes = store.food_items.filter((f) => f.restaurant_id === r.id);
      const branches = (r.branches || []).map((b: any) => {
        let distance_km: number | undefined;
        if (userLat !== null && userLng !== null) {
          distance_km = calculateHaversineDistanceKm(userLat, userLng, b.latitude, b.longitude);
        }
        return {
          ...b,
          distance_km,
        };
      });

      if (userLat !== null && userLng !== null) {
        branches.sort((a: any, b: any) => (a.distance_km || 999) - (b.distance_km || 999));
      }

      const nearest_branch = branches[0] || null;
      const distance_km = nearest_branch?.distance_km;

      return {
        ...r,
        total_dishes: dishes.length,
        branches_count: branches.length,
        branches,
        nearest_branch,
        distance_km,
      };
    });

    // Search filter
    if (search && typeof search === "string") {
      const q = search.trim().toLowerCase();
      restaurants = restaurants.filter(
        (r: any) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.branches.some((b: any) => b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q))
      );
    }

    // Sort by proximity if coordinates available, otherwise by rating
    if (userLat !== null && userLng !== null) {
      restaurants.sort((a: any, b: any) => (a.distance_km || 999) - (b.distance_km || 999));
    } else {
      restaurants.sort((a: any, b: any) => b.rating - a.rating);
    }

    res.json({ success: true, count: restaurants.length, data: restaurants });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching restaurants." });
  }
}

export async function getRestaurantById(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    const { branch_id, lat, lng, location } = req.query;
    const store = db.getStore();

    const rest = store.restaurants.find((r: any) => r.id === id);
    if (!rest) {
      res.status(404).json({ success: false, message: "Restaurant not found." });
      return;
    }

    let userLat: number | null = lat ? parseFloat(lat as string) : null;
    let userLng: number | null = lng ? parseFloat(lng as string) : null;

    if ((userLat === null || userLng === null) && location && typeof location === "string") {
      const coords = DHAKA_AREAS_COORDS[location];
      if (coords) {
        userLat = coords.lat;
        userLng = coords.lng;
      }
    }

    const branches = (rest.branches || []).map((b: any) => {
      let distance_km: number | undefined;
      if (userLat !== null && userLng !== null) {
        distance_km = calculateHaversineDistanceKm(userLat, userLng, b.latitude, b.longitude);
      }
      return {
        ...b,
        distance_km,
      };
    });

    if (userLat !== null && userLng !== null) {
      branches.sort((a: any, b: any) => (a.distance_km || 999) - (b.distance_km || 999));
    }

    let activeBranch = branches[0];
    if (branch_id) {
      const matched = branches.find((b: any) => b.id === parseInt(branch_id as string, 10));
      if (matched) activeBranch = matched;
    }

    // Get dishes and calculate platform prices
    const dishes = store.food_items
      .filter((f) => f.restaurant_id === id)
      .map((food) => {
        const platformPrices = food.platforms.map((p: any) => {
          let delivery = p.delivery_fee;
          // Adjust delivery fee if branch distance is known
          if (activeBranch?.distance_km !== undefined) {
            const dist = activeBranch.distance_km;
            if (dist > 8) delivery += 25;
            else if (dist > 4) delivery += 15;
          }
          const total = p.item_price + delivery + (p.platform_fee || 0);
          return {
            name: p.platform_name,
            item: p.item_price,
            delivery,
            platform_fee: p.platform_fee || 0,
            eta: p.eta,
            url: p.url,
            discount_label: p.discount_label,
            is_available: p.is_available,
            total,
          };
        });

        const available = platformPrices.filter((p: any) => p.is_available);
        const totals = available.map((p: any) => p.total);
        const minTotal = totals.length ? Math.min(...totals) : 0;
        const maxTotal = totals.length ? Math.max(...totals) : 0;
        const bestPlatform = available.find((p: any) => p.total === minTotal)?.name || "Pathao Food";

        return {
          id: food.id,
          restaurant_id: food.restaurant_id,
          name: food.name,
          category: food.category,
          description: food.description,
          rating: food.rating,
          reviews: food.reviews_count,
          popular: food.is_popular,
          veg: food.is_veg,
          image_url: food.image_url,
          restaurant: rest.name,
          restaurant_slug: rest.slug,
          platforms: platformPrices,
          lowestPrice: Math.min(...platformPrices.map((p: any) => p.item)),
          bestDeal: {
            platform: bestPlatform,
            minTotal,
            maxTotal,
            savings: maxTotal - minTotal,
          },
        };
      });

    res.json({
      success: true,
      data: {
        ...rest,
        branches,
        active_branch: activeBranch,
        dishes,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching restaurant details." });
  }
}

export async function getRestaurantBranches(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    const { lat, lng } = req.query;
    const store = db.getStore();

    const rest = store.restaurants.find((r: any) => r.id === id);
    if (!rest) {
      res.status(404).json({ success: false, message: "Restaurant not found." });
      return;
    }

    let branches = (rest.branches || []).map((b: any) => {
      let distance_km: number | undefined;
      if (lat && lng) {
        distance_km = calculateHaversineDistanceKm(
          parseFloat(lat as string),
          parseFloat(lng as string),
          b.latitude,
          b.longitude
        );
      }
      return { ...b, distance_km };
    });

    if (lat && lng) {
      branches.sort((a: any, b: any) => (a.distance_km || 999) - (b.distance_km || 999));
    }

    res.json({ success: true, count: branches.length, data: branches });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching branches." });
  }
}

export async function getRestaurantMenu(req: Request, res: Response): Promise<void> {
  await getRestaurantById(req, res);
}
