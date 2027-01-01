import { test, describe } from "node:test";
import assert from "node:assert/strict";

interface TestCoupon {
  code: string;
  platform: string;
  type: "fixed" | "percentage" | "free_delivery";
  value: number;
  minOrder: number;
  maxDiscount?: number;
}

function calculateSavings(coupon: TestCoupon, orderSubtotal: number): number {
  if (orderSubtotal < coupon.minOrder) return 0;

  if (coupon.type === "fixed") {
    return Math.min(coupon.value, orderSubtotal);
  }
  if (coupon.type === "percentage") {
    const rawSavings = (orderSubtotal * coupon.value) / 100;
    return coupon.maxDiscount ? Math.min(rawSavings, coupon.maxDiscount) : rawSavings;
  }
  if (coupon.type === "free_delivery") {
    return coupon.value; // e.g. ৳35 standard delivery waived
  }
  return 0;
}

describe("SHAD Automated Testing: Coupon & Promo Discount Calculator", () => {
  test("Calculates fixed discount voucher (e.g. FPPROMO ৳50 off ৳300)", () => {
    const coupon: TestCoupon = {
      code: "FPPROMO",
      platform: "foodpanda",
      type: "fixed",
      value: 50,
      minOrder: 300,
    };

    const savingsQualifying = calculateSavings(coupon, 450);
    assert.equal(savingsQualifying, 50, "Should grant flat ৳50 discount when subtotal >= minOrder");

    const savingsUnderMin = calculateSavings(coupon, 250);
    assert.equal(savingsUnderMin, 0, "Should reject coupon when order is below minimum threshold");
  });

  test("Calculates percentage discount with cap (e.g. BKASH25 20% off up to ৳70)", () => {
    const coupon: TestCoupon = {
      code: "BKASH25",
      platform: "foodpanda",
      type: "percentage",
      value: 20,
      minOrder: 350,
      maxDiscount: 70,
    };

    // 20% of ৳400 = ৳80, but capped at ৳70
    const savingsCapped = calculateSavings(coupon, 400);
    assert.equal(savingsCapped, 70, "Should cap discount at maximum allowed limit (৳70)");

    // 20% of ৳350 = ৳70 (exact cap)
    const savingsExact = calculateSavings(coupon, 350);
    assert.equal(savingsExact, 70);
  });

  test("Calculates free delivery waiver (e.g. FREEDEL ৳35 off)", () => {
    const coupon: TestCoupon = {
      code: "FREEDEL",
      platform: "Pathao Food",
      type: "free_delivery",
      value: 35,
      minOrder: 400,
    };

    const savings = calculateSavings(coupon, 450);
    assert.equal(savings, 35, "Should waive full delivery fee amount");
  });
});
