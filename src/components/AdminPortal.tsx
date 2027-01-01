import React, { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { api, FoodItem, Coupon, AdminStats, User } from "../api";
import shadLogo from "../assets/shad-logo.jpg";

interface AdminPortalProps {
  currentUser: User;
  onExit: () => void;
  onLogout: () => void;
}

export function AdminPortal({ currentUser, onExit, onLogout }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "dishes" | "coupons" | "sync" | "users">("overview");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [dishes, setDishes] = useState<FoodItem[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [syncHistory, setSyncHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // New Dish Modal Form State
  const [showAddDish, setShowAddDish] = useState(false);
  const [newDishName, setNewDishName] = useState("");
  const [newDishRestId, setNewDishRestId] = useState(1);
  const [newDishCategory, setNewDishCategory] = useState("Bangladeshi");
  const [newDishDesc, setNewDishDesc] = useState("");
  const [newPricePathao, setNewPricePathao] = useState(350);
  const [newPriceFoodpanda, setNewPriceFoodpanda] = useState(360);
  const [newPriceFoodi, setNewPriceFoodi] = useState(345);

  // New Coupon Form State
  const [showAddCoupon, setShowAddCoupon] = useState(false);
  const [couponPlatform, setCouponPlatform] = useState("foodpanda");
  const [couponCode, setCouponCode] = useState("");
  const [couponType, setCouponType] = useState<"fixed" | "percentage" | "free_delivery">("fixed");
  const [couponValue, setCouponValue] = useState(50);
  const [couponMinOrder, setCouponMinOrder] = useState(300);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [statsRes, foodsRes, couponsRes, usersRes] = await Promise.all([
        api.getAdminStats(),
        api.getFoods(),
        api.getCoupons(),
        api.getUsers(),
      ]);

      if (statsRes.success) {
        setStats(statsRes.stats);
        setSyncHistory(statsRes.recentSyncs || []);
      }
      if (foodsRes.success) setDishes(foodsRes.data);
      if (couponsRes.success) setCoupons(couponsRes.data);
      if (usersRes.success) setUsers(usersRes.data);
    } catch (err) {
      console.error("Admin load error:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleTriggerSync() {
    setSyncing(true);
    setMessage(null);
    try {
      const res = await api.triggerSync("All");
      if (res.success) {
        setMessage(res.message);
        loadData();
      }
    } catch (err) {
      setMessage("Sync request failed.");
    } finally {
      setSyncing(false);
    }
  }

  async function handleAddDish(e: React.FormEvent) {
    e.preventDefault();
    try {
      const payload = {
        restaurant_id: newDishRestId,
        name: newDishName,
        category: newDishCategory,
        description: newDishDesc,
        rating: 4.6,
        platforms: [
          {
            platform_name: "Pathao Food",
            item_price: Number(newPricePathao),
            delivery_fee: 30,
            platform_fee: 5,
            eta: "25–35 min",
            url: "https://food.pathao.com/",
            is_available: true,
          },
          {
            platform_name: "foodpanda",
            item_price: Number(newPriceFoodpanda),
            delivery_fee: 35,
            platform_fee: 7,
            eta: "30–40 min",
            url: "https://www.foodpanda.com.bd/",
            is_available: true,
          },
          {
            platform_name: "Foodi",
            item_price: Number(newPriceFoodi),
            delivery_fee: 30,
            platform_fee: 0,
            eta: "25–40 min",
            url: "https://foodibd.com/",
            is_available: true,
          },
        ],
      };

      const res = await api.addFoodItem(payload);
      if (res.success) {
        setShowAddDish(false);
        setNewDishName("");
        setNewDishDesc("");
        loadData();
      }
    } catch (err) {
      alert("Failed to add dish");
    }
  }

  async function handleDeleteDish(id: number) {
    if (!confirm("Are you sure you want to remove this dish comparison?")) return;
    try {
      const res = await api.deleteFoodItem(id);
      if (res.success) loadData();
    } catch (err) {
      alert("Error deleting dish");
    }
  }

  async function handleAddCoupon(e: React.FormEvent) {
    e.preventDefault();
    try {
      const payload = {
        platform_name: couponPlatform,
        code: couponCode,
        discount_type: couponType,
        discount_value: Number(couponValue),
        min_order: Number(couponMinOrder),
        description: `Promo for ${couponPlatform}`,
        expires_at: "Valid all month",
      };
      const res = await api.addCoupon(payload);
      if (res.success) {
        setShowAddCoupon(false);
        setCouponCode("");
        loadData();
      }
    } catch (err) {
      alert("Failed to add coupon");
    }
  }

  async function handleDeleteCoupon(id: number) {
    if (!confirm("Delete this coupon code?")) return;
    try {
      const res = await api.deleteCoupon(id);
      if (res.success) loadData();
    } catch (err) {
      alert("Error deleting coupon");
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f2ec] text-[#17382d]">
      {/* Top Admin Header */}
      <header className="bg-[#17382d] text-white px-6 py-4 flex flex-wrap items-center justify-between border-b border-emerald-950 gap-4">
        <div className="flex items-center gap-3">
          <img
            src={shadLogo}
            alt="Shad Logo"
            className="w-10 h-10 rounded-full object-cover border-2 border-[#d8ef71] shadow-xs"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold tracking-tight">Shad Admin Center</span>
              <span className="bg-[#d8ef71] text-[#17382d] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                Admin Mode
              </span>
            </div>
            <span className="text-xs text-emerald-200">
              Database: <strong className="text-white">{stats?.databaseEngine || "PostgreSQL Ready"}</strong> • Host: {currentUser.email}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
          >
            <Icon name="arrow" size={15} />
            <span>Back to Public Website</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-semibold transition"
          >
            <Icon name="logOut" size={15} />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {/* Navigation Sub-bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-2 flex items-center justify-between overflow-x-auto gap-4">
        <div className="flex gap-2">
          {(
            [
              { id: "overview", label: "Dashboard Overview", icon: "layoutDashboard" },
              { id: "dishes", label: "Food Items & Prices", icon: "bag" },
              { id: "coupons", label: "Coupons & Deals", icon: "tag" },
              { id: "sync", label: "Platform Intel & Sync", icon: "refresh" },
              { id: "users", label: "Users & Accounts", icon: "users" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === item.id
                  ? "bg-[#17382d] text-white shadow-xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon name={item.icon} size={15} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleTriggerSync}
          disabled={syncing}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#e16b32] text-white text-xs font-bold hover:bg-[#c95924] transition shadow-xs disabled:opacity-50"
        >
          <Icon name="refresh" size={14} className={syncing ? "animate-spin" : ""} />
          <span>{syncing ? "Crawling Platforms..." : "Trigger Live Sync"}</span>
        </button>
      </div>

      {/* Main Admin Content Container */}
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {message && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="check" size={16} />
              <span>{message}</span>
            </div>
            <button onClick={() => setMessage(null)} className="p-1 hover:bg-emerald-100 rounded">
              <Icon name="x" size={14} />
            </button>
          </div>
        )}

        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#17382d] grid place-items-center">
                  <Icon name="bag" size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Total Dishes Compared</span>
                  <div className="text-2xl font-bold font-serif">{stats?.totalDishes ?? dishes.length}</div>
                  <span className="text-[11px] text-emerald-600 font-medium">Across 3 food platforms</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 grid place-items-center">
                  <Icon name="location" size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Partner Vendors</span>
                  <div className="text-2xl font-bold font-serif">{stats?.totalVendors ?? 10}</div>
                  <span className="text-[11px] text-amber-700 font-medium">Dhaka major food hubs</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 grid place-items-center">
                  <Icon name="tag" size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Active Coupons</span>
                  <div className="text-2xl font-bold font-serif">{stats?.activeCoupons ?? coupons.length}</div>
                  <span className="text-[11px] text-rose-600 font-medium">Pathao, FP & Foodi codes</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#d8ef71]/50 text-[#17382d] grid place-items-center">
                  <Icon name="sparkle" size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase">Average Savings</span>
                  <div className="text-2xl font-bold font-serif text-[#164c3b]">৳{stats?.avgSavingsBdt ?? 74}</div>
                  <span className="text-[11px] text-emerald-700 font-medium">Per order for Dhaka foodies</span>
                </div>
              </div>
            </div>

            {/* Platform Comparison Snapshot */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="font-bold text-sm text-[#e63a43] flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#e63a43]"></span> Pathao Food
                  </span>
                  <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full font-bold">Live</span>
                </div>
                <div className="mt-3 text-xs space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Average Delivery ETA:</span>
                    <strong>20–30 min</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Delivery Charge:</span>
                    <strong>৳30.00</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Popular Exclusives:</span>
                    <strong>Takeout, Chillox</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="font-bold text-sm text-[#d70f64] flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#d70f64]"></span> foodpanda
                  </span>
                  <span className="text-xs bg-pink-50 text-pink-700 px-2 py-0.5 rounded-full font-bold">Live</span>
                </div>
                <div className="mt-3 text-xs space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Average Delivery ETA:</span>
                    <strong>25–35 min</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Delivery Charge:</span>
                    <strong>৳25.00</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Membership Perk:</span>
                    <strong>PandaPro Free Delivery</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="font-bold text-sm text-[#ef6a24] flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ef6a24]"></span> Foodi BD
                  </span>
                  <span className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full font-bold">Live</span>
                </div>
                <div className="mt-3 text-xs space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Average Delivery ETA:</span>
                    <strong>30–45 min</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Delivery Charge:</span>
                    <strong>৳25–35.00</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Backing:</span>
                    <strong>US-Bangla Group</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DISHES & PRICES */}
        {activeTab === "dishes" && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-serif font-bold text-lg">Compared Dishes Catalog</h3>
                <p className="text-xs text-gray-500">Live prices on Pathao Food, Foodpanda & Foodi</p>
              </div>
              <button
                onClick={() => setShowAddDish(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#17382d] text-white text-xs font-bold hover:bg-[#122e25] transition shadow-xs"
              >
                <Icon name="plus" size={16} />
                <span>Add New Food Item</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 uppercase text-[10px] font-bold tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Dish & Restaurant</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-[#e63a43]">Pathao Food</th>
                    <th className="py-3 px-4 text-[#d70f64]">Foodpanda</th>
                    <th className="py-3 px-4 text-[#ef6a24]">Foodi</th>
                    <th className="py-3 px-4">Best Deal</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {dishes.map((d) => {
                    const pPathao = d.platforms.find((p) => p.name === "Pathao Food");
                    const pPanda = d.platforms.find((p) => p.name === "foodpanda");
                    const pFoodi = d.platforms.find((p) => p.name === "Foodi");

                    return (
                      <tr key={d.id} className="hover:bg-gray-50/70 transition">
                        <td className="py-3.5 px-4">
                          <strong className="block text-sm text-[#17382d]">{d.name}</strong>
                          <span className="text-gray-500 text-[11px]">{d.restaurant}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-semibold text-[10px]">
                            {d.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <strong>৳{pPathao ? pPathao.item : "—"}</strong>
                          <small className="block text-gray-400">+৳{pPathao?.delivery} del</small>
                        </td>
                        <td className="py-3.5 px-4">
                          <strong>৳{pPanda ? pPanda.item : "—"}</strong>
                          <small className="block text-gray-400">+৳{pPanda?.delivery} del</small>
                        </td>
                        <td className="py-3.5 px-4">
                          <strong>৳{pFoodi ? pFoodi.item : "—"}</strong>
                          <small className="block text-gray-400">+৳{pFoodi?.delivery} del</small>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                            {d.bestDeal?.platform || "Best"} (Save ৳{d.bestDeal?.savings})
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleDeleteDish(d.id)}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                            title="Delete Item"
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: COUPONS & DEALS */}
        {activeTab === "coupons" && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-serif font-bold text-lg">Active Platform Coupons</h3>
                <p className="text-xs text-gray-500">Managed vouchers for Foodpanda, Pathao Food & FoodiBD</p>
              </div>
              <button
                onClick={() => setShowAddCoupon(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#17382d] text-white text-xs font-bold hover:bg-[#122e25] transition shadow-xs"
              >
                <Icon name="plus" size={16} />
                <span>Create Coupon Code</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 uppercase text-[10px] font-bold tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Platform</th>
                    <th className="py-3 px-4">Promo Code</th>
                    <th className="py-3 px-4">Discount</th>
                    <th className="py-3 px-4">Min. Order</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {coupons.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50/70 transition">
                      <td className="py-3.5 px-4 font-bold">{c.platform_name}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 font-mono font-bold">
                          {c.code}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <strong className="text-emerald-700">
                          {c.discount_type === "percentage"
                            ? `${c.discount_value}%`
                            : c.discount_type === "free_delivery"
                            ? "Free Delivery"
                            : `৳${c.discount_value}`}
                        </strong>
                      </td>
                      <td className="py-3.5 px-4">৳{c.min_order}</td>
                      <td className="py-3.5 px-4 text-gray-500">{c.description}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleDeleteCoupon(c.id)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
                        >
                          <Icon name="trash" size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: PLATFORM INTEL & SYNC */}
        {activeTab === "sync" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
              <h3 className="font-serif font-bold text-lg mb-2">Live Crawlers & Synchronization Status</h3>
              <p className="text-xs text-gray-600 mb-6">
                Shad continuously monitors menus, pricing updates, and promo campaigns across Pathao Food, Foodpanda, and Foodi.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-4 rounded-xl border border-red-200 bg-red-50/40">
                  <span className="font-bold text-sm text-[#e63a43] block">Pathao Food Gateway</span>
                  <span className="text-[11px] text-gray-500">food.pathao.com</span>
                  <div className="mt-3 text-xs space-y-1">
                    <div>Status: <span className="text-emerald-700 font-bold">Active & Synchronized</span></div>
                    <div>Covered Zones: <span className="font-semibold">9 Major Dhaka Areas</span></div>
                    <div>Active Promos: <span className="font-semibold">PATHAO50, FREEDEL</span></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-pink-200 bg-pink-50/40">
                  <span className="font-bold text-sm text-[#d70f64] block">Foodpanda Bangladesh API</span>
                  <span className="text-[11px] text-gray-500">foodpanda.com.bd</span>
                  <div className="mt-3 text-xs space-y-1">
                    <div>Status: <span className="text-emerald-700 font-bold">Active & Synchronized</span></div>
                    <div>Covered Zones: <span className="font-semibold">11 Nationwide Hubs</span></div>
                    <div>Active Promos: <span className="font-semibold">FPPROMO, PANDAPRO</span></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-orange-200 bg-orange-50/40">
                  <span className="font-bold text-sm text-[#ef6a24] block">Foodi BD (US-Bangla)</span>
                  <span className="text-[11px] text-gray-500">foodibd.com</span>
                  <div className="mt-3 text-xs space-y-1">
                    <div>Status: <span className="text-emerald-700 font-bold">Active & Synchronized</span></div>
                    <div>Covered Zones: <span className="font-semibold">Dhaka Central & Suburbs</span></div>
                    <div>Active Promos: <span className="font-semibold">FOODI100, USBFREE</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sync History Logs */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs">
              <h4 className="font-bold text-sm mb-3">Recent Sync Activity Logs</h4>
              <div className="space-y-2">
                {syncHistory.map((item, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-xl flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <strong className="text-gray-800">{item.platform_name}:</strong>
                      <span className="text-gray-600">{item.message}</span>
                    </div>
                    <span className="text-[11px] text-gray-400">
                      {new Date(item.completed_at).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: USERS & ACCOUNTS */}
        {activeTab === "users" && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-serif font-bold text-lg">Registered Users</h3>
              <p className="text-xs text-gray-500">Active foodies and administrative accounts</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 uppercase text-[10px] font-bold tracking-wider border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Member Since</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/70 transition">
                      <td className="py-3.5 px-4">
                        <strong className="block text-gray-900">{u.name}</strong>
                        <span className="text-gray-500 text-[11px]">{u.email}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.role === "admin"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-gray-600">{u.default_location || "Dhanmondi, Dhaka"}</td>
                      <td className="py-3.5 px-4 text-gray-500">{u.phone || "—"}</td>
                      <td className="py-3.5 px-4 text-gray-400">Recently</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: ADD FOOD ITEM */}
      {showAddDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddDish(false);
          }}
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 popup-modal">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-base">Add New Food Item for Comparison</h3>
              <button onClick={() => setShowAddDish(false)} className="text-gray-400 hover:text-gray-700">
                <Icon name="x" size={18} />
              </button>
            </div>
            <form onSubmit={handleAddDish} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Item Name</label>
                <input
                  required
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="e.g. Smoky BBQ Beef Burger"
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Restaurant</label>
                  <select
                    value={newDishRestId}
                    onChange={(e) => setNewDishRestId(Number(e.target.value))}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value={1}>Sultan’s Dine</option>
                    <option value={2}>Chillox</option>
                    <option value={3}>Takeout</option>
                    <option value={4}>Kacchi Bhai</option>
                    <option value={5}>Madchef</option>
                    <option value={6}>Kiyoshi</option>
                    <option value={7}>Dhaba</option>
                    <option value={8}>Pizza Hut</option>
                    <option value={9}>Star Kabab</option>
                    <option value={10}>Khanas</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Category</label>
                  <select
                    value={newDishCategory}
                    onChange={(e) => setNewDishCategory(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option>Bangladeshi</option>
                    <option>Burgers</option>
                    <option>Asian</option>
                    <option>Indian</option>
                    <option>Pizza</option>
                    <option>Fast Food</option>
                    <option>Vegetarian</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newDishDesc}
                  onChange={(e) => setNewDishDesc(e.target.value)}
                  placeholder="Delicious ingredients..."
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="pt-2 border-t border-gray-100">
                <span className="font-bold block mb-2 text-gray-700">Platform Prices (BDT)</span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] text-red-600 font-bold block mb-1">Pathao Food (৳)</label>
                    <input
                      type="number"
                      value={newPricePathao}
                      onChange={(e) => setNewPricePathao(Number(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-pink-600 font-bold block mb-1">foodpanda (৳)</label>
                    <input
                      type="number"
                      value={newPriceFoodpanda}
                      onChange={(e) => setNewPriceFoodpanda(Number(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-orange-600 font-bold block mb-1">Foodi (৳)</label>
                    <input
                      type="number"
                      value={newPriceFoodi}
                      onChange={(e) => setNewPriceFoodi(Number(e.target.value))}
                      className="w-full p-2 border rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddDish(false)}
                  className="px-4 py-2 border rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#17382d] text-white font-bold rounded-xl shadow-xs"
                >
                  Save Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD COUPON */}
      {showAddCoupon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddCoupon(false);
          }}
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 popup-modal">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-base">Create Promo Code</h3>
              <button onClick={() => setShowAddCoupon(false)} className="text-gray-400 hover:text-gray-700">
                <Icon name="x" size={18} />
              </button>
            </div>
            <form onSubmit={handleAddCoupon} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Platform</label>
                <select
                  value={couponPlatform}
                  onChange={(e) => setCouponPlatform(e.target.value)}
                  className="w-full p-2 border rounded-lg bg-white"
                >
                  <option value="foodpanda">foodpanda</option>
                  <option value="Pathao Food">Pathao Food</option>
                  <option value="Foodi">Foodi</option>
                  <option value="All">All Platforms</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Promo Code</label>
                <input
                  required
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="e.g. DHAKA70"
                  className="w-full p-2 border rounded-lg font-mono uppercase"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Discount Type</label>
                  <select
                    value={couponType}
                    onChange={(e) => setCouponType(e.target.value as any)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value="fixed">Fixed BDT (৳)</option>
                    <option value="percentage">Percentage (%)</option>
                    <option value="free_delivery">Free Delivery</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Discount Value</label>
                  <input
                    type="number"
                    value={couponValue}
                    onChange={(e) => setCouponValue(Number(e.target.value))}
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Minimum Order Amount (৳)</label>
                <input
                  type="number"
                  value={couponMinOrder}
                  onChange={(e) => setCouponMinOrder(Number(e.target.value))}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCoupon(false)}
                  className="px-4 py-2 border rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#17382d] text-white font-bold rounded-xl shadow-xs"
                >
                  Create Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
