import React, { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { api, Restaurant, RestaurantBranch, FoodItem } from "../api";
import pathaoFoodLogo from "../assets/brands/pathao-food.webp";
import foodpandaLogo from "../assets/brands/foodpanda.svg";
import foodiLogo from "../assets/brands/foodi.png";

interface RestaurantMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurantId: number | null;
  initialBranchId?: number;
  userLocation: string;
  userCoords?: { lat: number; lng: number } | null;
  onInspectFoodBreakdown: (food: FoodItem) => void;
}

export function RestaurantMenuModal({
  isOpen,
  onClose,
  restaurantId,
  initialBranchId,
  userLocation,
  userCoords,
  onInspectFoodBreakdown,
}: RestaurantMenuModalProps) {
  const [restaurantData, setRestaurantData] = useState<(Restaurant & { branches: RestaurantBranch[]; active_branch: RestaurantBranch; dishes: FoodItem[] }) | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState<number | null>(initialBranchId || null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [branchSearch, setBranchSearch] = useState("");

  useEffect(() => {
    if (initialBranchId) {
      setSelectedBranchId(initialBranchId);
    }
  }, [initialBranchId, isOpen]);

  useEffect(() => {
    if (isOpen && restaurantId) {
      loadRestaurant(restaurantId, selectedBranchId || initialBranchId);
    }
  }, [isOpen, restaurantId, selectedBranchId, userLocation, userCoords]);

  async function loadRestaurant(id: number, branchId?: number) {
    setLoading(true);
    try {
      const res = await api.getRestaurantDetails(id, {
        branch_id: branchId,
        location: userLocation,
        lat: userCoords?.lat,
        lng: userCoords?.lng,
      });
      if (res.success && res.data) {
        setRestaurantData(res.data);
        if (!selectedBranchId && res.data.active_branch) {
          setSelectedBranchId(res.data.active_branch.id);
        }
      }
    } catch (err) {
      console.error("Failed to load restaurant details:", err);
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen || !restaurantId) return null;

  const restaurant = restaurantData;
  const activeBranch = restaurant?.branches?.find((b) => b.id === selectedBranchId) || restaurant?.active_branch || restaurant?.branches?.[0];

  const categories = ["All", ...Array.from(new Set(restaurant?.dishes?.map((d) => d.category) || []))];

  const filteredDishes = (restaurant?.dishes || []).filter((dish) => {
    const matchesCategory = selectedCategory === "All" || dish.category === selectedCategory;
    const matchesSearch = !searchFilter || dish.name.toLowerCase().includes(searchFilter.toLowerCase()) || dish.description.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-900/10 flex flex-col max-h-[92vh] popup-modal">
        {/* Top Header */}
        <div className="bg-[#17382d] text-white p-5 sm:p-6 relative border-b border-emerald-950/40">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
            aria-label="Close modal"
          >
            <Icon name="x" size={20} />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pr-10">
            <div className="flex items-center gap-4">
              <img
                src={restaurant?.logo_url || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&auto=format&fit=crop&q=80"}
                alt={restaurant?.name || "Restaurant"}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-md bg-white"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {restaurant?.name || "Loading..."}
                  </h2>
                  <span className="bg-[#d8ef71] text-[#17382d] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                    Verified Vendor
                  </span>
                </div>
                <p className="text-xs text-emerald-200 mt-0.5 font-medium">
                  {restaurant?.cuisine}
                </p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-emerald-100">
                  <div className="flex items-center gap-1 text-amber-300 font-bold">
                    <Icon name="star" size={14} filled />
                    <span>{restaurant?.rating || 4.7}</span>
                  </div>
                  <span>•</span>
                  <span>{restaurant?.reviews_count || "2k+"} reviews</span>
                  <span>•</span>
                  <span className="text-emerald-300 font-medium">
                    {restaurant?.branches?.length || 0} Outlets in Dhaka
                  </span>
                </div>
              </div>
            </div>

            {/* Platform Badges */}
            <div className="bg-emerald-950/60 p-3 rounded-2xl border border-white/10 flex flex-col gap-1.5 self-stretch sm:self-auto">
              <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
                Comparing Menus Across 3 Apps:
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold text-white">
                  <img src={pathaoFoodLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                  Pathao Food
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold text-white">
                  <img src={foodpandaLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                  foodpanda
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold text-white">
                  <img src={foodiLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                  Foodi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Branch / Outlet Selector Row */}
        <div className="bg-[#f7f5ef] border-b border-gray-200 px-5 py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <Icon name="store" size={17} className="text-emerald-800" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#17382d]">
                Select Outlet / Branch:
              </span>
              {userCoords && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live GPS Active
                </span>
              )}
            </div>

            {activeBranch && (
              <div className="text-xs text-gray-600 flex items-center gap-2">
                <span className="text-emerald-800 font-semibold">{activeBranch.address}</span>
                <span>•</span>
                <span className="text-gray-500 font-medium">{activeBranch.opening_hours}</span>
              </div>
            )}
          </div>

          {/* Branch Pill Buttons with Search */}
          <div className="flex flex-col gap-2">
            {(restaurant?.branches?.length || 0) > 3 && (
              <div className="relative max-w-xs">
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 flex items-center pointer-events-none">
                  <Icon name="search" size={12} />
                </div>
                <input
                  type="text"
                  value={branchSearch}
                  onChange={(e) => setBranchSearch(e.target.value)}
                  placeholder="Filter outlet (e.g. Dhanmondi, Uttara, Banani)..."
                  className="w-full pl-7 pr-6 py-1 bg-white text-xs rounded-xl border border-gray-200 focus:border-emerald-600 focus:outline-none"
                />
                {branchSearch && (
                  <button
                    onClick={() => setBranchSearch("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {(restaurant?.branches || [])
                .filter(
                  (b) =>
                    !branchSearch ||
                    b.name.toLowerCase().includes(branchSearch.toLowerCase()) ||
                    b.area.toLowerCase().includes(branchSearch.toLowerCase()) ||
                    b.address.toLowerCase().includes(branchSearch.toLowerCase())
                )
                .map((branch) => {
                  const isSelected = branch.id === selectedBranchId;
                  const isNearest = restaurant?.branches?.[0]?.id === branch.id && branch.distance_km !== undefined;

                  return (
                    <button
                      key={branch.id}
                      onClick={() => {
                        setSelectedBranchId(branch.id);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                        isSelected
                          ? "bg-[#17382d] text-white border-[#17382d] shadow-sm"
                          : "bg-white text-gray-700 border-gray-200 hover:border-emerald-700 hover:bg-emerald-50/50"
                      }`}
                    >
                      <Icon name="location" size={13} className={isSelected ? "text-[#d8ef71]" : "text-gray-400"} />
                      <span>{branch.name}</span>
                      {branch.distance_km !== undefined && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                            isSelected
                              ? "bg-white/20 text-[#d8ef71]"
                              : isNearest
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {branch.distance_km} km {isNearest ? "• Nearest" : ""}
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Menu Search and Filter Controls */}
        <div className="px-5 py-3 border-b border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#e16b32] text-white shadow-xs"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Menu Item Search */}
          <div className="relative w-full sm:w-64">
            <Icon name="search" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter menu dishes..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 bg-gray-50 focus:bg-white"
            />
          </div>
        </div>

        {/* Menu Grid with 3-Way Platform Price Comparison */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 bg-[#faf9f5]">
          {loading ? (
            <div className="py-20 text-center text-sm text-gray-500 flex flex-col items-center justify-center gap-2">
              <Icon name="refresh" size={24} className="animate-spin text-emerald-800" />
              <span>Loading full menu & live platform pricing...</span>
            </div>
          ) : filteredDishes.length === 0 ? (
            <div className="py-16 text-center text-sm text-gray-500">
              No menu dishes found matching your selection.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDishes.map((dish) => {
                const minTotal = dish.bestDeal.minTotal;
                const savings = dish.bestDeal.savings;

                return (
                  <div
                    key={dish.id}
                    className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-serif text-base font-bold text-[#17382d]">
                              {dish.name}
                            </h4>
                            {dish.veg && (
                              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-sm bg-emerald-100 text-emerald-800">
                                VEG
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-gray-500 font-semibold">
                            {dish.category}
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-xs text-gray-400 block text-[10px] uppercase font-bold">
                            Lowest Total
                          </span>
                          <span className="text-base font-extrabold text-[#e16b32]">
                            ৳{minTotal}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 line-clamp-2 mt-1.5">
                        {dish.description}
                      </p>
                    </div>

                    {/* 3-Platform Comparison Table */}
                    <div className="space-y-1.5 border-t border-gray-100 pt-2.5">
                      {dish.platforms.map((platform) => {
                        const isBest = platform.total === minTotal;
                        return (
                          <div
                            key={platform.name}
                            className={`flex items-center justify-between text-xs p-2 rounded-xl transition ${
                              isBest ? "bg-emerald-50/80 border border-emerald-300 font-semibold" : "bg-gray-50"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {platform.name === "Pathao Food" && (
                                <img src={pathaoFoodLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                              )}
                              {platform.name === "foodpanda" && (
                                <img src={foodpandaLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                              )}
                              {platform.name === "Foodi" && (
                                <img src={foodiLogo} alt="" className="w-3.5 h-3.5 object-contain" />
                              )}
                              <span className="text-gray-800">{platform.name}</span>
                              <span className="text-[10px] text-gray-400">({platform.eta})</span>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-[11px] text-gray-500">
                                ৳{platform.item} + ৳{platform.delivery}
                              </span>
                              <span className={`font-bold ${isBest ? "text-emerald-800 font-extrabold" : "text-gray-700"}`}>
                                ৳{platform.total}
                              </span>
                              {isBest && (
                                <span className="text-[10px] font-extrabold text-[#e16b32] bg-orange-100 px-1.5 py-0.5 rounded">
                                  WINNER
                                </span>
                              )}
                              <a
                                href={platform.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-gray-400 hover:text-emerald-700 transition"
                                title={`Order on ${platform.name}`}
                              >
                                <Icon name="arrow" size={13} />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-xs">
                      <span className="text-[11px] font-semibold text-emerald-800">
                        {savings > 0 ? (
                          <>Save up to <strong>৳{savings}</strong> on {dish.bestDeal.platform}</>
                        ) : (
                          <>Same price across apps</>
                        )}
                      </span>

                      <button
                        onClick={() => onInspectFoodBreakdown(dish)}
                        className="text-gray-600 hover:text-[#17382d] font-bold text-[11px] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>Price breakdown</span>
                        <Icon name="chevron" size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
