import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateHaversineDistanceKm,
  DHAKA_AREAS_COORDS,
} from "../backend/src/controllers/restaurantController.js";
import { seedRestaurants, seedFoodItems } from "../backend/src/db/seedData.js";

test("SHAD Automated Testing: Restaurants, Branches & Live Location Tracking", async (t) => {
  await t.test("Calculates Haversine distance between coordinates correctly", () => {
    // Distance between Dhanmondi (23.7461, 90.3742) and Gulshan 1 (23.7780, 90.4160)
    const dhanmondi = DHAKA_AREAS_COORDS["Dhanmondi, Dhaka"];
    const gulshan = DHAKA_AREAS_COORDS["Gulshan 1, Dhaka"];
    const distanceKm = calculateHaversineDistanceKm(
      dhanmondi.lat,
      dhanmondi.lng,
      gulshan.lat,
      gulshan.lng
    );

    assert.ok(distanceKm > 4.5 && distanceKm < 6.5, `Distance was ${distanceKm} km`);
  });

  await t.test("Identifies the closest branch accurately using live coordinates", () => {
    // User is standing at Shimanto Square, Dhanmondi (23.7380, 90.3740)
    const userLat = 23.7380;
    const userLng = 90.3740;

    const sultansDine = seedRestaurants.find((r) => r.slug === "sultans-dine");
    assert.ok(sultansDine, "Sultan's Dine must exist in seed data");
    assert.ok(sultansDine.branches && sultansDine.branches.length >= 4, "Must have multiple branches");

    // Calculate distance to each branch
    const branchDistances = sultansDine.branches.map((b) => ({
      branch: b,
      dist: calculateHaversineDistanceKm(userLat, userLng, b.latitude, b.longitude),
    }));

    branchDistances.sort((a, b) => a.dist - b.dist);
    const closest = branchDistances[0];

    // Closest branch must be Dhanmondi
    assert.match(closest.branch.name, /Dhanmondi/i);
    assert.ok(closest.dist < 2.0, `Expected closest branch < 2km, got ${closest.dist} km`);
  });

  await t.test("Every restaurant has multiple branches across Dhaka zones with valid coordinates", () => {
    assert.ok(seedRestaurants.length >= 25, "Expected at least 25 restaurants");

    for (const restaurant of seedRestaurants) {
      assert.ok(restaurant.branches, `${restaurant.name} must have branches`);
      assert.ok(restaurant.branches.length >= 3, `${restaurant.name} must have at least 3 branches across Dhaka`);

      for (const branch of restaurant.branches) {
        assert.ok(branch.name, "Branch must have name");
        assert.ok(branch.address, "Branch must have address");
        assert.ok(branch.area, "Branch must have area");
        assert.ok(typeof branch.latitude === "number" && branch.latitude > 23.5 && branch.latitude < 24.0, "Latitude must be valid Dhaka coord");
        assert.ok(typeof branch.longitude === "number" && branch.longitude > 90.2 && branch.longitude < 90.6, "Longitude must be valid Dhaka coord");
        assert.ok(
          branch.platforms && (branch.platforms.pathao || branch.platforms.foodpanda || branch.platforms.foodi),
          "Branch must be on at least one food delivery platform"
        );
      }
    }
  });

  await t.test("Restaurant dishes have complete 3-platform pricing comparison", () => {
    assert.ok(seedFoodItems.length >= 30, "Expected expanded menu dishes");

    for (const food of seedFoodItems) {
      assert.ok(food.restaurant_id, `Dish ${food.name} must link to a restaurant_id`);
      assert.ok(food.platforms.length === 3, `Dish ${food.name} must have Pathao, foodpanda and Foodi listings`);

      const platformNames = food.platforms.map((p) => p.platform_name);
      assert.ok(platformNames.includes("Pathao Food"));
      assert.ok(platformNames.includes("foodpanda"));
      assert.ok(platformNames.includes("Foodi"));

      for (const p of food.platforms) {
        assert.ok(p.item_price > 0, "Item price must be positive");
        assert.ok(p.delivery_fee >= 0, "Delivery fee must be non-negative");
        assert.ok(p.url.startsWith("http"), "Platform deep link URL must be valid");
      }
    }
  });

  await t.test("Entire Dhaka City coverage includes all primary zones and neighborhoods", () => {
    const totalAreas = Object.keys(DHAKA_AREAS_COORDS).length;
    assert.ok(totalAreas >= 60, `Expected at least 60 Dhaka areas, got ${totalAreas}`);

    const requiredNeighborhoods = [
      "Dhanmondi, Dhaka",
      "Gulshan 1, Dhaka",
      "Gulshan 2, Dhaka",
      "Banani, Dhaka",
      "Uttara (Sector 1-10), Dhaka",
      "Mirpur 10, Dhaka",
      "Mohammadpur, Dhaka",
      "Khilgaon, Dhaka",
      "Badda, Dhaka",
      "Banasree, Dhaka",
      "Old Dhaka (Puran Dhaka), Dhaka",
      "Wari, Dhaka",
      "Lalbagh, Dhaka",
      "Chawkbazar, Dhaka",
      "Jatrabari, Dhaka",
      "Sayedabad, Dhaka",
      "Motijheel, Dhaka",
      "Paltan, Dhaka",
      "Farmgate, Dhaka",
      "Tejgaon, Dhaka",
      "Agargaon, Dhaka",
      "Savar, Dhaka",
      "Keraniganj, Dhaka",
    ];

    for (const neighborhood of requiredNeighborhoods) {
      assert.ok(
        DHAKA_AREAS_COORDS[neighborhood],
        `Neighborhood ${neighborhood} must be present in Dhaka coordinates lookup`
      );
      const coord = DHAKA_AREAS_COORDS[neighborhood];
      assert.ok(coord.lat > 23.5 && coord.lat < 24.0, `Latitude of ${neighborhood} must be in Dhaka range`);
      assert.ok(coord.lng > 90.2 && coord.lng < 90.6, `Longitude of ${neighborhood} must be in Dhaka range`);
    }
  });
});
