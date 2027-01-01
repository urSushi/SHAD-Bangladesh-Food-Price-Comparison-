import { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { api, Coupon } from "../api";

interface CouponsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CouponsModal({ isOpen, onClose }: CouponsModalProps) {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Calculator state
  const [calcSubtotal, setCalcSubtotal] = useState("450");
  const [calcPlatform, setCalcPlatform] = useState("foodpanda");
  const [calcResult, setCalcResult] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      api.getCoupons().then((res) => {
        if (res.success) setCoupons(res.data);
      });
      runCalculator("450", "foodpanda");
    }
  }, [isOpen]);

  async function runCalculator(subtotalStr: string, platform: string) {
    const amount = Number(subtotalStr);
    if (!isNaN(amount) && amount > 0) {
      const res = await api.calculateBestCoupon(platform, amount);
      if (res.success) setCalcResult(res);
    }
  }

  function handleCopy(code: string) {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  }

  if (!isOpen) return null;

  const filteredCoupons = coupons.filter(
    (c) => selectedPlatform === "All" || c.platform_name === selectedPlatform || c.platform_name === "All"
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden popup-modal">
        {/* Header */}
        <div className="bg-[#17382d] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10"
          >
            <Icon name="x" size={20} />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 bg-[#d8ef71] text-[#17382d] rounded-lg">
              <Icon name="tag" size={18} />
            </span>
            <h3 className="font-serif text-xl font-bold">Active Coupons & Deals Aggregator</h3>
          </div>
          <p className="text-emerald-100 text-xs">
            Live discount codes for Pathao Food, Foodpanda Bangladesh & FoodiBD
          </p>

          {/* Platform Filter Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto text-xs font-semibold">
            {["All", "Pathao Food", "foodpanda", "Foodi"].map((plat) => (
              <button
                key={plat}
                onClick={() => setSelectedPlatform(plat)}
                className={`px-3.5 py-1.5 rounded-xl transition ${
                  selectedPlatform === plat
                    ? "bg-[#d8ef71] text-[#17382d] shadow-xs"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {plat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Trivago Smart Coupon Calculator */}
          <div className="bg-[#f8f5ed] border border-amber-200/80 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#17382d]">
              <Icon name="sparkle" size={16} />
              <span>Smart Discount Calculator</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-3">
              <div>
                <label className="block text-[11px] text-gray-500 font-medium mb-1">Order Subtotal (৳)</label>
                <input
                  type="number"
                  value={calcSubtotal}
                  onChange={(e) => {
                    setCalcSubtotal(e.target.value);
                    runCalculator(e.target.value, calcPlatform);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 font-medium mb-1">Select Platform</label>
                <select
                  value={calcPlatform}
                  onChange={(e) => {
                    setCalcPlatform(e.target.value);
                    runCalculator(calcSubtotal, e.target.value);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-lg bg-white"
                >
                  <option value="foodpanda">foodpanda</option>
                  <option value="Pathao Food">Pathao Food</option>
                  <option value="Foodi">Foodi</option>
                </select>
              </div>
              <div className="bg-emerald-100/70 border border-emerald-300/60 rounded-xl p-2.5 flex flex-col justify-center">
                <span className="text-[10px] text-emerald-800 font-bold uppercase">Estimated Net Payable</span>
                <div className="text-base font-bold text-[#17382d]">
                  ৳{calcResult?.finalTotal ?? calcSubtotal}
                  {calcResult?.discountAmount > 0 && (
                    <small className="text-emerald-700 text-xs font-semibold ml-2">
                      (Saved ৳{calcResult.discountAmount} with {calcResult.bestCoupon?.code})
                    </small>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Coupon Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredCoupons.map((coupon) => {
              const isFoodpanda = coupon.platform_name === "foodpanda";
              const isPathao = coupon.platform_name === "Pathao Food";

              const badgeColor = isFoodpanda
                ? "bg-pink-100 text-pink-800 border-pink-200"
                : isPathao
                ? "bg-red-100 text-red-800 border-red-200"
                : "bg-orange-100 text-orange-800 border-orange-200";

              return (
                <div
                  key={coupon.id}
                  className="border border-dashed border-gray-300 rounded-2xl p-4 bg-white hover:border-[#17382d] transition shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                        {coupon.platform_name}
                      </span>
                      <span className="text-[11px] text-gray-400">{coupon.expires_at}</span>
                    </div>

                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-base font-extrabold text-[#17382d] bg-gray-100 px-2 py-0.5 rounded">
                        {coupon.code}
                      </span>
                      <span className="text-emerald-700 font-bold text-xs">
                        {coupon.discount_type === "percentage"
                          ? `${coupon.discount_value}% OFF`
                          : coupon.discount_type === "free_delivery"
                          ? "FREE DELIVERY"
                          : `৳${coupon.discount_value} OFF`}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 line-clamp-2">{coupon.description}</p>
                    <div className="text-[11px] text-gray-500 mt-1">
                      Min. Order: <strong>৳{coupon.min_order}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="w-full py-1.5 px-3 rounded-xl border border-gray-200 hover:border-[#17382d] text-xs font-bold transition flex items-center justify-center gap-1.5 bg-gray-50 hover:bg-emerald-50 text-[#17382d]"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Icon name="check" size={14} className="text-emerald-600" />
                        <span className="text-emerald-700">Code Copied!</span>
                      </>
                    ) : (
                      <>
                        <Icon name="tag" size={14} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
