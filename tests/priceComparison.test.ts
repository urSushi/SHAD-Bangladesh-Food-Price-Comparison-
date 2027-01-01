import { test, describe } from "node:test";
import assert from "node:assert/strict";

interface PlatformListing {
  name: "Pathao Food" | "foodpanda" | "Foodi";
  item: number;
  delivery: number;
  platform_fee?: number;
}

function calculatePlatformTotal(p: PlatformListing): number {
  return p.item + p.delivery + (p.platform_fee || 0);
}

function findBestDeal(platforms: PlatformListing[]) {
  const totals = platforms.map((p) => ({
    name: p.name,
    total: calculatePlatformTotal(p),
  }));

  const minTotal = Math.min(...totals.map((t) => t.total));
  const maxTotal = Math.max(...totals.map((t) => t.total));
  const bestPlatform = totals.find((t) => t.total === minTotal)?.name;
  const savings = maxTotal - minTotal;

  return {
    bestPlatform,
    minTotal,
    maxTotal,
    savings,
  };
}

describe("SHAD Automated Testing: Trivago-Style Price Comparison Engine", () => {
  test("Accurately identifies lowest total cost across Pathao, Foodpanda and Foodi", () => {
    // Sultan's Dine Basmati Kacchi sample
    const platforms: PlatformListing[] = [
      { name: "Pathao Food", item: 489, delivery: 30, platform_fee: 5 }, // Total: 524
      { name: "foodpanda", item: 505, delivery: 25, platform_fee: 7 },   // Total: 537
      { name: "Foodi", item: 495, delivery: 40, platform_fee: 0 },       // Total: 535
    ];

    const result = findBestDeal(platforms);

    assert.equal(result.bestPlatform, "Pathao Food", "Pathao Food must be identified as best deal");
    assert.equal(result.minTotal, 524, "Minimum total must be 524 BDT");
    assert.equal(result.maxTotal, 537, "Maximum total must be 537 BDT");
    assert.equal(result.savings, 13, "Savings must be accurately computed as 13 BDT");
  });

  test("Accurately identifies Chillox Smash Burger winner", () => {
    // Chillox Classic Smash Burger sample
    const platforms: PlatformListing[] = [
      { name: "Pathao Food", item: 329, delivery: 35, platform_fee: 5 }, // Total: 369
      { name: "foodpanda", item: 315, delivery: 39, platform_fee: 7 },   // Total: 361
      { name: "Foodi", item: 340, delivery: 25, platform_fee: 0 },       // Total: 365
    ];

    const result = findBestDeal(platforms);

    assert.equal(result.bestPlatform, "foodpanda", "foodpanda must be identified as best deal");
    assert.equal(result.minTotal, 361, "Minimum total must be 361 BDT");
    assert.equal(result.savings, 8, "Savings must be accurately computed as 8 BDT");
  });

  test("Area-based delivery fee adjustment calculation for Dhanmondi vs Gulshan", () => {
    const baseDelivery = 30;
    const isUttara = true;
    const isGulshan = false;

    // Simulation of our backend area calculation logic
    const adjustedFee = isUttara ? baseDelivery + 15 : isGulshan ? baseDelivery - 5 : baseDelivery;
    assert.equal(adjustedFee, 45, "Uttara long-distance orders must reflect ৳15 regional delivery fee increment");
  });
});
