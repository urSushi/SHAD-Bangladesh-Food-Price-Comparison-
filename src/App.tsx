import { useEffect, useMemo, useRef, useState } from "react";
import foodSpread from "./assets/food-spread.png";
import foodiLogo from "./assets/brands/foodi.png";
import foodpandaLogo from "./assets/brands/foodpanda.svg";
import pathaoFoodLogo from "./assets/brands/pathao-food.webp";
import shadLogo from "./assets/shad-logo.jpg";
import { Icon } from "./components/Icon";
import { AuthModal } from "./components/AuthModal";
import { AdminPortal } from "./components/AdminPortal";
import { CouponsModal } from "./components/CouponsModal";
import { PriceBreakdownModal } from "./components/PriceBreakdownModal";
import { IdeasModal } from "./components/IdeasModal";
import { RestaurantMenuModal } from "./components/RestaurantMenuModal";
import { RestaurantCard } from "./components/RestaurantCard";
import { api, FoodItem, Restaurant, User } from "./api";
import {
  DHAKA_LOCATIONS as LOCATIONS,
  DHAKA_AREAS_COORDS,
  DHAKA_ZONES,
  findNearestDhakaArea,
} from "./dhakaLocations";

const categoryStyles: Record<string, string> = {
  Bangladeshi: "linear-gradient(135deg,#d38a30,#7b361b)",
  Burgers: "linear-gradient(135deg,#f0bd4e,#ab3c1b)",
  Asian: "linear-gradient(135deg,#d9632b,#732218)",
  Indian: "linear-gradient(135deg,#efb342,#b74828)",
  Pizza: "linear-gradient(135deg,#c43d27,#6b1812)",
  "Fast Food": "linear-gradient(135deg,#f28e2b,#993910)",
  "Cafe & Desserts": "linear-gradient(135deg,#8d4b38,#451c14)",
  Vegetarian: "linear-gradient(135deg,#4e9f3d,#1e5128)",
};

function BrandLogo({
  name,
  compact = false,
}: {
  name: "Pathao Food" | "foodpanda" | "Foodi";
  compact?: boolean;
}) {
  if (name === "Pathao Food") {
    return (
      <span className={`brand-logo pathao-brand ${compact ? "compact" : ""}`}>
        <img src={pathaoFoodLogo} alt="" />
        {!compact && <span className="sr-only">Pathao Food</span>}
      </span>
    );
  }

  const isPanda = name === "foodpanda";
  return (
    <span
      className={`brand-logo ${isPanda ? "foodpanda-brand" : "foodi-brand"} ${compact ? "compact" : ""}`}
    >
      <img src={isPanda ? foodpandaLogo : foodiLogo} alt="" />
      {!compact && <span className="brand-word">{name}</span>}
    </span>
  );
}

function Logo({ onClick, light = false }: { onClick?: () => void; light?: boolean }) {
  return (
    <a
      className={`logo cursor-pointer ${light ? "logo-light" : ""}`}
      onClick={onClick}
      aria-label="Shad home"
    >
      <img src={shadLogo} alt="Shad Logo" className="logo-img" />
      <span className="logo-title">
        Shad<span>.</span>
      </span>
    </a>
  );
}

export function App() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<number | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState<number | undefined>(undefined);
  const [showRestaurantMenuModal, setShowRestaurantMenuModal] = useState(false);
  const [mainViewMode, setMainViewMode] = useState<"foods" | "restaurants">("foods");
  const [outletSearch, setOutletSearch] = useState("");
  const [selectedOutletArea, setSelectedOutletArea] = useState<string>("All");

  // Live Location Tracking State
  const [isLiveLocationActive, setIsLiveLocationActive] = useState(false);
  const [liveCoords, setLiveCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const geoWatchIdRef = useRef<number | null>(null);

  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [location, setLocation] = useState("Dhanmondi, Dhaka");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Recommended");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const resultsRef = useRef<HTMLElement>(null);
  const locationDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Search Suggestions State
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  }

  // Toggle Live GPS Location Tracking
  function toggleLiveLocation() {
    if (isLiveLocationActive) {
      if (geoWatchIdRef.current !== null) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      setIsLiveLocationActive(false);
      setLiveCoords(null);
      showToast("Live GPS disabled. Using manual delivery zone.");
      return;
    }

    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser.");
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGpsLoading(false);
        const { latitude, longitude } = position.coords;
        setLiveCoords({ lat: latitude, lng: longitude });
        setIsLiveLocationActive(true);

        const nearest = findNearestDhakaArea(latitude, longitude);
        setLocation(nearest);
        showToast(`Live GPS tracked: ${nearest.split(",")[0]} (Real-time distances active)`);

        try {
          geoWatchIdRef.current = navigator.geolocation.watchPosition(
            (pos) => {
              setLiveCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            },
            (err) => console.warn("Watch position error:", err),
            { enableHighAccuracy: true, maximumAge: 30000, timeout: 20000 }
          );
        } catch (e) {
          // ignore
        }
      },
      (error) => {
        setGpsLoading(false);
        console.warn("GPS error:", error);
        showToast("Location permission was not granted. Please pick your area manually.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSuggestionsOpen(false);
      }
      if (
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(e.target as Node)
      ) {
        setLocationDropdownOpen(false);
      }
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(e.target as Node)
      ) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter food & restaurant suggestions as user types
  const searchSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        isTrending: true,
        dishes: foods.slice(0, 4),
        vendors: (restaurants.length ? restaurants : Array.from(new Set(foods.map((f) => f.restaurant))).map((name, idx) => ({ id: idx + 1, name } as Restaurant))).slice(0, 5),
      };
    }

    const matchedDishes = foods
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedVendors = restaurants
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine?.toLowerCase().includes(q) ||
          r.branches?.some((b) => b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q))
      )
      .slice(0, 4);

    return {
      isTrending: false,
      dishes: matchedDishes,
      vendors: matchedVendors.length ? matchedVendors : foods
        .filter((f) => f.restaurant.toLowerCase().includes(q))
        .map((f) => ({ id: f.restaurant_id, name: f.restaurant } as Restaurant))
        .slice(0, 3),
    };
  }, [foods, restaurants, query]);

  // Authentication & Modals State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<"login" | "register" | "admin">("login");
  const [showAdminPortal, setShowAdminPortal] = useState(false);
  const [showCouponsModal, setShowCouponsModal] = useState(false);
  const [showIdeasModal, setShowIdeasModal] = useState(false);
  const [selectedFoodForBreakdown, setSelectedFoodForBreakdown] = useState<FoodItem | null>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Load User profile and initial Foods on mount
  useEffect(() => {
    document.title = "SHAD (স্বাদ) — Bangladesh Food Price Comparison";
    checkAuth();
  }, []);

  useEffect(() => {
    loadFoods();
    loadRestaurants();
  }, [location, liveCoords]);

  async function checkAuth() {
    const token = api.getToken();
    if (token) {
      try {
        const res = await api.getMe();
        if (res.success && res.user) {
          setCurrentUser(res.user);
          loadFavorites();
        } else {
          api.clearToken();
        }
      } catch (err) {
        api.clearToken();
      }
    }
  }

  async function loadFavorites() {
    try {
      const res = await api.getFavorites();
      if (res.success && res.data) {
        setFavorites(res.data.map((f: any) => f.id));
      }
    } catch (err) {
      console.warn("Could not load favorites");
    }
  }

  async function loadFoods() {
    try {
      const res = await api.getFoods({ location });
      if (res.success && res.data) {
        setFoods(res.data);
      }
    } catch (err) {
      console.warn("Backend not reached yet, using default comparison dataset");
    }
  }

  async function loadRestaurants() {
    try {
      const res = await api.getRestaurants({
        location,
        lat: liveCoords?.lat,
        lng: liveCoords?.lng,
      });
      if (res.success && res.data) {
        setRestaurants(res.data);
      }
    } catch (err) {
      console.warn("Could not load restaurants");
    }
  }

  const visibleFoods = useMemo(() => {
    let list = foods.filter((food) => {
      const matchesCategory =
        category === "All" || (category === "Vegetarian" ? food.veg : food.category === category);
      const term = activeQuery.toLowerCase();
      return (
        matchesCategory &&
        (!term ||
          `${food.name} ${food.restaurant} ${food.category} ${food.description}`
            .toLowerCase()
            .includes(term))
      );
    });

    if (sort === "Lowest total") {
      list = [...list].sort((a, b) => (a.bestDeal?.minTotal || 0) - (b.bestDeal?.minTotal || 0));
    } else if (sort === "Fastest delivery") {
      list = [...list].sort(
        (a, b) => parseInt(a.platforms[0]?.eta || "30") - parseInt(b.platforms[0]?.eta || "30")
      );
    } else if (sort === "Top rated") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [foods, activeQuery, category, sort]);

  function search() {
    setActiveQuery(query);
    setTimeout(
      () => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      50
    );
  }

  async function handleToggleFavorite(foodId: number) {
    if (!currentUser) {
      setAuthInitialTab("login");
      setShowAuthModal(true);
      return;
    }

    try {
      const res = await api.toggleFavorite(foodId);
      if (res.success) {
        setFavorites((prev) =>
          res.isFavorite ? [...prev, foodId] : prev.filter((id) => id !== foodId)
        );
        showToast(res.isFavorite ? "Saved to your favorites!" : "Removed from favorites.");
      }
    } catch (err) {
      setFavorites((prev) =>
        prev.includes(foodId) ? prev.filter((id) => id !== foodId) : [...prev, foodId]
      );
      showToast("Updated favorites.");
    }
  }

  function handleLogout() {
    api.clearToken();
    setCurrentUser(null);
    setShowAdminPortal(false);
    setUserDropdownOpen(false);
  }

  function handleOpenRestaurantMenu(restId: number, branchId?: number) {
    setSelectedRestaurantId(restId);
    setSelectedBranchId(branchId);
    setShowRestaurantMenuModal(true);
  }

  const totalOutletsCount = useMemo(() => {
    return restaurants.reduce(
      (acc, r) => acc + (r.branches?.length || r.branches_count || 1),
      0
    );
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    let list = restaurants;
    const q = outletSearch.trim().toLowerCase();
    const areaFilter = selectedOutletArea;

    if (q) {
      list = list.filter((r) => {
        const brandMatch =
          r.name.toLowerCase().includes(q) || r.cuisine?.toLowerCase().includes(q);
        const branchMatch = (r.branches || []).some(
          (b) =>
            b.name.toLowerCase().includes(q) ||
            b.area.toLowerCase().includes(q) ||
            b.address.toLowerCase().includes(q)
        );
        return brandMatch || branchMatch;
      });
    }

    if (areaFilter !== "All") {
      list = list.filter((r) =>
        (r.branches || []).some((b) =>
          b.area.toLowerCase().includes(areaFilter.toLowerCase()) ||
          b.address.toLowerCase().includes(areaFilter.toLowerCase()) ||
          b.name.toLowerCase().includes(areaFilter.toLowerCase())
        )
      );
    }

    return list;
  }, [restaurants, outletSearch, selectedOutletArea]);

  const matchingOutletsCount = useMemo(() => {
    const q = outletSearch.trim().toLowerCase();
    const areaFilter = selectedOutletArea;

    return filteredRestaurants.reduce((acc, r) => {
      const branches = (r.branches || []).filter((b) => {
        const matchesArea =
          areaFilter === "All" ||
          b.area.toLowerCase().includes(areaFilter.toLowerCase()) ||
          b.address.toLowerCase().includes(areaFilter.toLowerCase()) ||
          b.name.toLowerCase().includes(areaFilter.toLowerCase());
        const matchesQ =
          !q ||
          r.name.toLowerCase().includes(q) ||
          b.name.toLowerCase().includes(q) ||
          b.area.toLowerCase().includes(q) ||
          b.address.toLowerCase().includes(q);
        return matchesArea && matchesQ;
      });
      return acc + (branches.length > 0 ? branches.length : 1);
    }, 0);
  }, [filteredRestaurants, outletSearch, selectedOutletArea]);

  // If Admin Portal is active, show the full admin dashboard
  if (showAdminPortal && currentUser?.role === "admin") {
    return (
      <AdminPortal
        currentUser={currentUser}
        onExit={() => setShowAdminPortal(false)}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="app-shell">
      {/* Top Navigation Bar */}
      <header className="topbar">
        <div className="container nav-wrap">
          <Logo onClick={() => setActiveQuery("")} />

          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            <button
              className={`cursor-pointer ${mainViewMode === "foods" ? "active" : ""}`}
              onClick={() => {
                setMainViewMode("foods");
                resultsRef.current?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Icon name="food" size={15} />
              <span>Compare Food</span>
            </button>
            <button
              className={`cursor-pointer ${mainViewMode === "restaurants" ? "active" : ""}`}
              onClick={() => {
                setMainViewMode("restaurants");
                resultsRef.current?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Icon name="store" size={15} />
              <span>Restaurants & Outlets</span>
              {totalOutletsCount > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold ml-1 shadow-2xs">
                  {totalOutletsCount} Outlets
                </span>
              )}
            </button>
            <button
              onClick={() => setShowCouponsModal(true)}
              className="cursor-pointer"
            >
              <Icon name="tag" size={16} />
              <span>Deals & Coupons</span>
            </button>
            <a href="#how" className="cursor-pointer">
              <Icon name="sparkle" size={16} />
              <span>How it works</span>
            </a>
          </nav>

          <div className="nav-actions">
            {/* Delivery Location Selector with Live GPS Toggle */}
            <div className="relative" ref={locationDropdownRef}>
              <button
                className={`location-pill cursor-pointer ${isLiveLocationActive ? "location-live" : ""}`}
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                aria-label="Change delivery location"
              >
                <div className="relative flex items-center justify-center">
                  <Icon name="location" size={17} />
                  {isLiveLocationActive && (
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  )}
                </div>
                <span>{location}</span>
                <Icon name="chevron" size={14} />
              </button>

              {locationDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 w-80 max-w-[calc(100vw-32px)] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 popup-dropdown overflow-hidden flex flex-col max-h-[460px]">
                  {/* Turn On Live Location Toggle Button */}
                  <div className="p-2.5 border-b border-gray-100 bg-gray-50/50">
                    <button
                      onClick={() => {
                        toggleLiveLocation();
                        setLocationDropdownOpen(false);
                      }}
                      disabled={gpsLoading}
                      className={`w-full text-left p-2.5 rounded-xl transition flex items-center justify-between cursor-pointer ${
                        isLiveLocationActive
                          ? "bg-emerald-600 text-white font-bold shadow-xs"
                          : "bg-emerald-50 text-emerald-950 hover:bg-emerald-100 font-semibold"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`p-1.5 rounded-lg ${
                            isLiveLocationActive ? "bg-emerald-700 text-white" : "bg-emerald-200/60 text-emerald-800"
                          }`}
                        >
                          <Icon name="location" size={16} />
                        </div>
                        <div>
                          <div className="text-xs leading-tight font-bold">
                            {gpsLoading
                              ? "Tracking GPS..."
                              : isLiveLocationActive
                              ? "Live Location: ON"
                              : "Turn On Live Location"}
                          </div>
                          <div
                            className={`text-[10px] leading-tight ${
                              isLiveLocationActive ? "text-emerald-100" : "text-emerald-700"
                            }`}
                          >
                            {isLiveLocationActive ? "Auto-tracks nearest outlets" : "GPS real-time distance"}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-8 h-4.5 rounded-full p-0.5 transition flex items-center ${
                          isLiveLocationActive ? "bg-white justify-end" : "bg-gray-300 justify-start"
                        }`}
                      >
                        <div
                          className={`w-3.5 h-3.5 rounded-full transition shadow-xs ${
                            isLiveLocationActive ? "bg-emerald-600" : "bg-white"
                          }`}
                        />
                      </div>
                    </button>
                  </div>

                  {/* Search Area Input */}
                  <div className="px-3 py-2 border-b border-gray-100 bg-white">
                    <div className="relative flex items-center">
                      <div className="absolute left-2.5 text-gray-400 flex items-center pointer-events-none">
                        <Icon name="search" size={13} />
                      </div>
                      <input
                        type="text"
                        value={locationSearch}
                        onChange={(e) => setLocationSearch(e.target.value)}
                        placeholder="Search any Dhaka area (e.g. Wari, Banasree)..."
                        className="w-full pl-8 pr-7 py-1.5 bg-gray-50 hover:bg-gray-100/70 focus:bg-white text-xs rounded-xl border border-gray-200 focus:border-emerald-500 focus:outline-none transition placeholder:text-gray-400 font-medium"
                      />
                      {locationSearch && (
                        <button
                          type="button"
                          onClick={() => setLocationSearch("")}
                          className="absolute right-2 text-gray-400 hover:text-gray-600 text-xs p-0.5 cursor-pointer"
                          aria-label="Clear area search"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Locations List (Scrollable) */}
                  <div className="overflow-y-auto flex-1 divide-y divide-gray-50 overscroll-contain">
                    {locationSearch.trim() ? (
                      // Filtered Flat Results
                      <div>
                        <div className="px-3.5 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50/70">
                          Matching Areas ({LOCATIONS.filter((loc) => loc.toLowerCase().includes(locationSearch.toLowerCase())).length})
                        </div>
                        {LOCATIONS.filter((loc) =>
                          loc.toLowerCase().includes(locationSearch.toLowerCase())
                        ).length === 0 ? (
                          <div className="py-6 text-center text-xs text-gray-400">
                            No area found for "{locationSearch}"
                          </div>
                        ) : (
                          LOCATIONS.filter((loc) =>
                            loc.toLowerCase().includes(locationSearch.toLowerCase())
                          ).map((loc) => (
                            <button
                              key={loc}
                              onClick={() => {
                                if (isLiveLocationActive) {
                                  toggleLiveLocation();
                                }
                                setLocation(loc);
                                setLocationDropdownOpen(false);
                                setLocationSearch("");
                                showToast(`Delivering to ${loc}`);
                              }}
                              className={`w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-emerald-50 transition flex items-center justify-between cursor-pointer ${
                                location === loc
                                  ? "text-[#164c3b] bg-emerald-50 font-bold"
                                  : "text-gray-700"
                              }`}
                            >
                              <span>{loc}</span>
                              {location === loc && (
                                <Icon name="check" size={14} className="text-emerald-600" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    ) : (
                      // Grouped by Dhaka Zones
                      DHAKA_ZONES.map((zone) => (
                        <div key={zone.name} className="py-1">
                          <div className="px-3.5 py-1 text-[10px] font-bold text-emerald-900/60 uppercase tracking-wider bg-gray-50/90 sticky top-0 backdrop-blur-xs">
                            {zone.name}
                          </div>
                          {zone.areas.map((loc) => (
                            <button
                              key={loc}
                              onClick={() => {
                                if (isLiveLocationActive) {
                                  toggleLiveLocation();
                                }
                                setLocation(loc);
                                setLocationDropdownOpen(false);
                                setLocationSearch("");
                                showToast(`Delivering to ${loc}`);
                              }}
                              className={`w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-emerald-50 transition flex items-center justify-between cursor-pointer ${
                                location === loc
                                  ? "text-[#164c3b] bg-emerald-50 font-bold"
                                  : "text-gray-700"
                              }`}
                            >
                              <span>{loc}</span>
                              {location === loc && (
                                <Icon name="check" size={14} className="text-emerald-600" />
                              )}
                            </button>
                          ))}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Dropdown Footer */}
                  <div className="px-3.5 py-1.5 text-[10px] font-medium text-gray-500 border-t border-gray-100 flex items-center justify-between bg-gray-50/80">
                    <span>{LOCATIONS.length} Dhaka Neighborhoods</span>
                    <span className="text-emerald-700 font-bold">Dhaka City Coverage</span>
                  </div>
                </div>
              )}
            </div>

            {/* Saved Items */}
            <button
              className="saved-button cursor-pointer"
              onClick={() => resultsRef.current?.scrollIntoView({ behavior: "smooth" })}
            >
              <Icon name="heart" size={17} />
              <span>Saved</span>
              {favorites.length > 0 && <b>{favorites.length}</b>}
            </button>

            {/* User Account / Admin Button */}
            {currentUser ? (
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 py-1.5 px-3 rounded-full bg-emerald-900/10 hover:bg-emerald-900/15 transition text-xs font-bold text-[#17382d] cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#164c3b] text-[#d8ef71] grid place-items-center text-xs font-bold uppercase">
                    {currentUser.name.charAt(0)}
                  </span>
                  <span className="max-w-[90px] truncate">{currentUser.name}</span>
                  <Icon name="chevron" size={13} />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 popup-dropdown text-xs">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <strong className="block text-gray-900 truncate">{currentUser.name}</strong>
                      <span className="text-[11px] text-gray-400 truncate block">{currentUser.email}</span>
                      <span className="mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800">
                        {currentUser.role}
                      </span>
                    </div>

                    {currentUser.role === "admin" && (
                      <button
                        onClick={() => {
                          setShowAdminPortal(true);
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-amber-800 hover:bg-amber-50 font-bold flex items-center gap-2 cursor-pointer"
                      >
                        <Icon name="layoutDashboard" size={15} />
                        <span>Admin Control Center</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowCouponsModal(true);
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                    >
                      <Icon name="tag" size={15} />
                      <span>Browse Dhaka Coupons</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowIdeasModal(true);
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                    >
                      <Icon name="sparkle" size={15} />
                      <span>Trivago Food Vision</span>
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-gray-100 font-semibold cursor-pointer"
                    >
                      <Icon name="logOut" size={15} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    setAuthInitialTab("login");
                    setShowAuthModal(true);
                  }}
                  className="auth-login-btn"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    setAuthInitialTab("register");
                    setShowAuthModal(true);
                  }}
                  className="auth-signup-btn"
                >
                  Sign Up
                </button>
              </div>
            )}

            <button
              className="mobile-menu cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open menu"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span>
                  <Icon name="sparkle" size={15} />
                </span>{" "}
                Trivago for Food Delivery in Bangladesh
              </div>
              <h1>
                One craving.
                <br />
                <em>The best deal.</em>
              </h1>
              <p className="hero-lede">
                Compare menu prices, real delivery fees, and coupons across{" "}
                <strong>Pathao Food</strong>, <strong>foodpanda</strong> & <strong>Foodi</strong>
                —in one single view.
              </p>

              <div className="search-panel" ref={searchContainerRef}>
                <div className="search-main-row">
                  <div className="search-icon-box">
                    <Icon name="search" size={22} />
                  </div>
                  <div className="search-inputs-wrap">
                    <input
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setSuggestionsOpen(true);
                      }}
                      onFocus={() => setSuggestionsOpen(true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setSuggestionsOpen(false);
                          search();
                        }
                      }}
                      placeholder="Search kacchi, burgers, ramen, pizza..."
                      aria-label="Search food or restaurants"
                    />
                    <div
                      className="search-location-inline cursor-pointer hover:opacity-85 transition"
                      onClick={() => {
                        setLocationDropdownOpen(true);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      title="Click to change Dhaka area"
                    >
                      <Icon name="location" size={13} />
                      <span>
                        Delivering to <strong>{location}</strong>
                      </span>
                    </div>
                  </div>
                  <button
                    className="primary-button cursor-pointer"
                    onClick={() => {
                      setSuggestionsOpen(false);
                      search();
                    }}
                  >
                    Compare prices <Icon name="arrow" size={18} />
                  </button>
                </div>

                {/* Autocomplete Suggestions Dropdown */}
                {suggestionsOpen && (
                  <div className="search-suggestions-dropdown popup-dropdown">
                    {searchSuggestions.dishes.length > 0 && (
                      <div className="suggestion-section">
                        <div className="suggestion-section-title flex items-center gap-1.5">
                          {searchSuggestions.isTrending ? (
                            <>
                              <Icon name="flame" size={13} className="text-amber-600" />
                              <span>Trending Craved Dishes</span>
                            </>
                          ) : (
                            <>
                              <Icon name="food" size={13} className="text-emerald-700" />
                              <span>Matching Food Items</span>
                            </>
                          )}
                        </div>
                        {searchSuggestions.dishes.map((dish) => (
                          <div
                            key={dish.id}
                            className="suggestion-item"
                            onClick={() => {
                              setQuery(dish.name);
                              setActiveQuery(dish.name);
                              setCategory("All");
                              setSuggestionsOpen(false);
                              resultsRef.current?.scrollIntoView({ behavior: "smooth" });
                            }}
                          >
                            <div className="suggestion-item-left">
                              <div className="suggestion-item-icon">
                                <Icon name="food" size={16} />
                              </div>
                              <div>
                                <div className="suggestion-item-name">{dish.name}</div>
                                <div className="suggestion-item-sub">
                                  {dish.restaurant} • {dish.category}
                                </div>
                              </div>
                            </div>
                            <span className="suggestion-item-price">
                              from ৳{dish.lowestPrice}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {searchSuggestions.vendors.length > 0 && (
                      <div className="suggestion-section">
                        <div className="suggestion-section-title flex items-center gap-1.5">
                          <Icon name="store" size={13} className="text-emerald-700" />
                          <span>
                            {searchSuggestions.isTrending
                              ? "Popular Restaurants & Vendors"
                              : "Matching Restaurants & Vendors"}
                          </span>
                        </div>
                        {searchSuggestions.vendors.map((vendor) => (
                          <div
                            key={vendor.id}
                            className="suggestion-item cursor-pointer"
                            onClick={() => {
                              setSelectedRestaurantId(vendor.id);
                              setShowRestaurantMenuModal(true);
                              setSuggestionsOpen(false);
                            }}
                          >
                            <div className="suggestion-item-left">
                              <div className="suggestion-item-icon">
                                <Icon name="store" size={15} />
                              </div>
                              <div>
                                <div className="suggestion-item-name">{vendor.name}</div>
                                <div className="suggestion-item-sub">
                                  {vendor.cuisine ? `${vendor.cuisine} • ` : ""}
                                  {vendor.nearest_branch
                                    ? `Nearest: ${vendor.nearest_branch.name} (${vendor.distance_km ?? "—"} km)`
                                    : `${vendor.branches?.length || "Multi"} outlets in Dhaka`}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                              <span>Select Branch & Menu</span>
                              <Icon name="arrow" size={12} />
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {searchSuggestions.dishes.length === 0 &&
                      searchSuggestions.vendors.length === 0 && (
                        <div className="p-4 text-center text-sm text-gray-500">
                          No results matching "<strong>{query}</strong>". Press Enter to search all items.
                        </div>
                      )}
                  </div>
                )}
              </div>

              <div className="trust-row">
                <div className="faces">
                  <span>RA</span>
                  <span>NS</span>
                  <span>TK</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="stars flex items-center gap-0.5 text-amber-500">
                    <Icon name="star" size={13} filled />
                    <Icon name="star" size={13} filled />
                    <Icon name="star" size={13} filled />
                    <Icon name="star" size={13} filled />
                    <Icon name="star" size={13} filled />
                  </div>
                  <strong>4.9</strong>
                  <small>Loved by 15,000+ foodies in Dhaka</small>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="image-frame">
                <img
                  src={foodSpread}
                  alt="A spread of biryani, burger, noodles and grilled chicken"
                />
              </div>
              <div className="deal-float">
                <div className="float-icon">
                  <Icon name="shield" size={21} />
                </div>
                <div>
                  <small>Best price found</small>
                  <strong>Save up to ৳86</strong>
                </div>
              </div>
              <div className="time-float">
                <Icon name="clock" size={18} />
                <span>
                  <small>Fastest option</small>
                  <strong>20–30 min</strong>
                </span>
              </div>
              <div className="scribble">
                খাবার,
                <br />
                আরও সহজে!
              </div>
            </div>
          </div>

          <div className="container partner-strip">
            <span>Comparing live menus & delivery fees from</span>
            <div className="partner">
              <BrandLogo name="Pathao Food" />
            </div>
            <div className="partner">
              <BrandLogo name="foodpanda" />
            </div>
            <div className="partner">
              <BrandLogo name="Foodi" />
            </div>
          </div>
        </section>

        {/* Results / Comparison Section */}
        <section className="results-section" id="compare" ref={resultsRef}>
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">SMART PICKS FOR YOU</span>
                <h2>{activeQuery ? `Results for “${activeQuery}”` : "Compare popular cravings & restaurants"}</h2>
                <p>Real menu prices. Area delivery fees included. No surprises at checkout.</p>
              </div>
              <div className="results-count">
                {mainViewMode === "foods"
                  ? `${visibleFoods.length} dishes • ${totalOutletsCount} outlets in Dhaka`
                  : `${restaurants.length} brands • ${totalOutletsCount} active outlets`}
              </div>
            </div>

            {/* Segmented View Mode Switcher */}
            <div className="flex items-center justify-between border-b border-stone-200/60 pb-3 mb-6 gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 p-1 bg-stone-200/50 rounded-2xl">
                <button
                  onClick={() => setMainViewMode("foods")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                    mainViewMode === "foods"
                      ? "bg-[#164c3b] text-white shadow-xs"
                      : "text-stone-700 hover:text-black"
                  }`}
                >
                  <Icon name="food" size={15} />
                  <span>Compare Dishes ({visibleFoods.length})</span>
                </button>
                <button
                  onClick={() => setMainViewMode("restaurants")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                    mainViewMode === "restaurants"
                      ? "bg-[#164c3b] text-white shadow-xs"
                      : "text-stone-700 hover:text-black"
                  }`}
                >
                  <Icon name="store" size={15} />
                  <span>Browse Outlets & Branches ({totalOutletsCount} Outlets)</span>
                </button>
              </div>

              {isLiveLocationActive && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/80">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Live GPS Tracking Active ({location.split(",")[0]})</span>
                </div>
              )}
            </div>

            {mainViewMode === "foods" ? (
              <>
                <div className="filter-row">
                  <div className="category-tabs overflow-x-auto">
                    {[
                      "All",
                      "Bangladeshi",
                      "Burgers",
                      "Asian",
                      "Indian",
                      "Pizza",
                      "Fast Food",
                      "Cafe & Desserts",
                      "Vegetarian",
                    ].map((item) => (
                      <button
                        key={item}
                        className={`cursor-pointer ${category === item ? "selected" : ""}`}
                        onClick={() => setCategory(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <label className="sort-select">
                    Sort by:
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                      <option>Recommended</option>
                      <option>Lowest total</option>
                      <option>Fastest delivery</option>
                      <option>Top rated</option>
                    </select>
                  </label>
                </div>

                {/* Food Grid */}
                <div className="food-grid">
                  {visibleFoods.map((food) => (
                    <FoodCard
                      key={food.id}
                      food={food}
                      userLocation={location}
                      favorite={favorites.includes(food.id)}
                      onFavorite={() => handleToggleFavorite(food.id)}
                      onInspectBreakdown={() => setSelectedFoodForBreakdown(food)}
                      onSelectRestaurant={(restId) => {
                        setSelectedRestaurantId(restId);
                        setShowRestaurantMenuModal(true);
                      }}
                    />
                  ))}
                </div>

                {visibleFoods.length === 0 && (
                  <div className="empty-state">
                    <div>
                      <Icon name="search" size={28} />
                    </div>
                    <h3>No exact matches yet</h3>
                    <p>Try “kacchi”, “burger”, “ramen”, “pizza”, or clear your filters.</p>
                    <button
                      className="cursor-pointer"
                      onClick={() => {
                        setActiveQuery("");
                        setQuery("");
                        setCategory("All");
                      }}
                    >
                      Show all food
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Restaurant & Outlets Section with Dedicated Outlet Search */
              <div>
                {/* Outlet Search Bar & Filter Strip */}
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#ece8df] shadow-xs mb-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#17382d] flex items-center gap-2">
                        <Icon name="search" size={18} className="text-emerald-700" />
                        <span>Search Dhaka Outlets & Branches</span>
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Locate any specific outlet, branch, or area across Dhaka's top food brands.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200/60 self-start md:self-auto">
                      <Icon name="store" size={14} className="text-emerald-700" />
                      <span>
                        {matchingOutletsCount} Outlets Available {outletSearch || selectedOutletArea !== "All" ? "Matching Search" : "Across Dhaka"}
                      </span>
                    </div>
                  </div>

                  {/* Search Input Box */}
                  <div className="pt-4 flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 flex items-center pointer-events-none">
                        <Icon name="search" size={16} />
                      </div>
                      <input
                        type="text"
                        value={outletSearch}
                        onChange={(e) => setOutletSearch(e.target.value)}
                        placeholder="Search outlet name, road, area (e.g. Satmasjid Road, Banani 11, Uttara Sector 3, Mirpur 10, Wari)..."
                        className="w-full pl-10 pr-9 py-2.5 bg-[#faf9f5] hover:bg-stone-100/70 focus:bg-white text-xs sm:text-sm rounded-2xl border border-gray-200 focus:border-emerald-600 focus:outline-none transition placeholder:text-gray-400 font-medium shadow-2xs"
                      />
                      {outletSearch && (
                        <button
                          type="button"
                          onClick={() => setOutletSearch("")}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs p-1 cursor-pointer"
                          aria-label="Clear outlet search"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* Area Quick Filter Buttons */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                      {[
                        "All",
                        "Dhanmondi",
                        "Gulshan",
                        "Banani",
                        "Uttara",
                        "Mirpur",
                        "Old Dhaka",
                        "Khilgaon",
                        "Banasree",
                        "Mohammadpur",
                        "Bailey Road",
                      ].map((area) => (
                        <button
                          key={area}
                          onClick={() => setSelectedOutletArea(area)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                            selectedOutletArea === area
                              ? "bg-[#17382d] text-white border-[#17382d] shadow-2xs font-bold"
                              : "bg-[#faf9f5] text-gray-700 border-gray-200 hover:bg-emerald-50 hover:border-emerald-300"
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Filter Indicators */}
                  {(outletSearch || selectedOutletArea !== "All") && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 flex-wrap">
                      <span>Active Filters:</span>
                      {outletSearch && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px]">
                          Outlet Keyword: "{outletSearch}"
                          <button onClick={() => setOutletSearch("")} className="hover:text-red-700 ml-0.5 cursor-pointer">×</button>
                        </span>
                      )}
                      {selectedOutletArea !== "All" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px]">
                          Area: {selectedOutletArea}
                          <button onClick={() => setSelectedOutletArea("All")} className="hover:text-red-700 ml-0.5 cursor-pointer">×</button>
                        </span>
                      )}
                      <button
                        onClick={() => {
                          setOutletSearch("");
                          setSelectedOutletArea("All");
                        }}
                        className="text-emerald-700 hover:underline font-bold text-[11px] ml-auto cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Restaurant & Outlets Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRestaurants.map((rest) => (
                    <RestaurantCard
                      key={rest.id}
                      restaurant={rest}
                      searchQuery={outletSearch}
                      onSelect={(restId, branchId) => handleOpenRestaurantMenu(restId, branchId)}
                    />
                  ))}
                </div>

                {filteredRestaurants.length === 0 && (
                  <div className="empty-state">
                    <div>
                      <Icon name="store" size={28} />
                    </div>
                    <h3>No outlets or branches match your search</h3>
                    <p>
                      We couldn't find any outlets matching "{outletSearch || selectedOutletArea}". Try another area or clear your search filter.
                    </p>
                    <button
                      className="cursor-pointer"
                      onClick={() => {
                        setOutletSearch("");
                        setSelectedOutletArea("All");
                      }}
                    >
                      Clear outlet search
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-section" id="how">
          <div className="container">
            <div className="section-heading centered">
              <div>
                <span className="section-kicker">LESS SEARCHING, MORE EATING</span>
                <h2>From craving to checkout in three steps</h2>
              </div>
            </div>
            <div className="steps">
              <article>
                <span>01</span>
                <div className="step-icon">
                  <Icon name="search" />
                </div>
                <h3>Find your food</h3>
                <p>Search dishes and restaurants across Dhaka in one unified platform.</p>
              </article>
              <article>
                <span>02</span>
                <div className="step-icon">
                  <Icon name="sparkle" />
                </div>
                <h3>Compare the real total</h3>
                <p>See item price, delivery charge and active coupon savings side by side.</p>
              </article>
              <article>
                <span>03</span>
                <div className="step-icon">
                  <Icon name="bag" />
                </div>
                <h3>Order from the winner</h3>
                <p>Go directly to Pathao Food, Foodpanda or Foodi to place your order.</p>
              </article>
            </div>
          </div>
        </section>

        {/* The Shad Promise Section */}
        <section className="promise-section" id="about">
          <div className="container promise">
            <div>
              <span className="section-kicker">THE SHAD PROMISE</span>
              <h2>
                Good food decisions
                <br />
                should feel effortless.
              </h2>
            </div>
            <div className="promise-points">
              <p>
                <Icon name="shield" />
                <span>
                  <strong>Transparent by default</strong>
                  We show the full estimated checkout total—including platform and area delivery
                  fees.
                </span>
              </p>
              <p>
                <Icon name="clock" />
                <span>
                  <strong>Fresh comparisons</strong>
                  Menu prices and promo vouchers are constantly synchronized with Dhaka's top apps.
                </span>
              </p>
              <p>
                <Icon name="users" />
                <span>
                  <strong>Built for Bangladesh</strong>
                  Local cravings, local restaurants (Kacchi, Smash Burgers, Naan) and local delivery
                  fleets.
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container footer-inner">
          <div className="footer-brand-col">
            <Logo light onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
            <p className="footer-tagline">
              Compare smarter. Eat happier.
              <span className="block text-emerald-300/80 text-[11px] font-normal mt-0.5">
                Bangladesh’s Food Delivery Comparison Engine
              </span>
            </p>
          </div>

          <div className="footer-platforms-col">
            <span className="footer-label">Live Platform Integrations</span>
            <div className="footer-links">
              <span>Comparing live menus & fees from</span>
              <div className="inline-flex items-center gap-1.5 font-medium ml-1">
                <a
                  href="https://food.pathao.com/?_guestTokenRedirected=true"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pathao Food
                </a>
                <span className="text-emerald-500">•</span>
                <a
                  href="https://www.foodpanda.com.bd/?src=foodpanda.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  foodpanda BD
                </a>
                <span className="text-emerald-500">•</span>
                <a
                  href="https://foodibd.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Foodi BD
                </a>
              </div>
            </div>
          </div>

          <div className="footer-status-col">
            <div className="footer-status-badge">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
                  System Database
                </span>
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  {restaurants.length} Brands • {totalOutletsCount} Outlets Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        initialTab={authInitialTab}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === "admin" && authInitialTab === "admin") {
            setShowAdminPortal(true);
          }
        }}
      />

      <CouponsModal isOpen={showCouponsModal} onClose={() => setShowCouponsModal(false)} />

      <IdeasModal isOpen={showIdeasModal} onClose={() => setShowIdeasModal(false)} />

      <PriceBreakdownModal
        food={selectedFoodForBreakdown}
        location={location}
        onClose={() => setSelectedFoodForBreakdown(null)}
      />

      {/* Restaurant Branches & Full Menu Modal */}
      <RestaurantMenuModal
        isOpen={showRestaurantMenuModal}
        onClose={() => {
          setShowRestaurantMenuModal(false);
          setSelectedBranchId(undefined);
        }}
        restaurantId={selectedRestaurantId}
        initialBranchId={selectedBranchId}
        userLocation={location}
        userCoords={liveCoords}
        onInspectFoodBreakdown={(food) => setSelectedFoodForBreakdown(food)}
      />

      {/* Floating Animated Toast Popup */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#17382d] text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-semibold popup-toast border border-[#d8ef71]/30">
          <Icon name="check" size={16} className="text-[#d8ef71]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

function FoodCard({
  food,
  userLocation,
  favorite,
  onFavorite,
  onInspectBreakdown,
  onSelectRestaurant,
}: {
  food: FoodItem;
  userLocation?: string;
  favorite: boolean;
  onFavorite: () => void;
  onInspectBreakdown: () => void;
  onSelectRestaurant?: (restaurantId: number) => void;
}) {
  const minTotal = food.bestDeal?.minTotal || Math.min(...food.platforms.map((p) => p.total));
  const maxTotal = food.bestDeal?.maxTotal || Math.max(...food.platforms.map((p) => p.total));
  const savings = Math.max(0, maxTotal - minTotal);
  const locationName = (userLocation || "Dhanmondi").split(",")[0];

  return (
    <article className="food-card">
      <div className="food-card-top">
        <div
          className="food-thumb"
          style={{ background: categoryStyles[food.category] || categoryStyles["Bangladeshi"] }}
        >
          <img src={foodSpread} alt={food.name} />
          <span>{food.category}</span>
        </div>
        <div className="food-info">
          <div className="food-title-line">
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <div
                  className="restaurant cursor-pointer hover:underline inline-flex items-center gap-1 group"
                  onClick={() => onSelectRestaurant?.(food.restaurant_id)}
                  title="View restaurant outlets & full branch menu"
                >
                  <Icon name="store" size={13} className="text-emerald-700" />
                  <span className="group-hover:text-emerald-800 font-bold">{food.restaurant}</span>
                  {food.popular && <span>POPULAR</span>}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectRestaurant?.(food.restaurant_id);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition cursor-pointer"
                  title="Click to view all outlet locations and menu"
                >
                  <Icon name="location" size={10} className="text-emerald-700" />
                  <span>{locationName} Outlet ↗</span>
                </button>
              </div>
              <h3 className="cursor-pointer hover:text-[#e16b32]" onClick={onInspectBreakdown}>
                {food.name}
              </h3>
            </div>
            <button
              className={`cursor-pointer ${favorite ? "favorite active" : "favorite"}`}
              onClick={onFavorite}
              aria-label={favorite ? "Remove from saved" : "Save item"}
            >
              <Icon name="heart" size={19} filled={favorite} />
            </button>
          </div>
          <p className="line-clamp-2">{food.description}</p>
          <div className="rating">
            <Icon name="star" size={15} filled />
            <strong>{food.rating}</strong>
            <span>({food.reviews})</span>
            {food.veg && <b className="veg-tag">VEG</b>}
          </div>
        </div>
      </div>

      <div className="comparison-head">
        <span>Platform</span>
        <span>Item + delivery</span>
        <span>Total</span>
      </div>

      <div className="platform-list">
        {[...food.platforms]
          .sort((a, b) => a.total - b.total)
          .map((platform) => {
            const isBest = platform.total === minTotal;
            return (
              <div className={isBest ? "platform-row best" : "platform-row"} key={platform.name}>
                <div className="platform-name">
                  <BrandLogo name={platform.name} compact />
                  <span>
                    {platform.name}
                    <small>
                      <Icon name="clock" size={12} /> {platform.eta}
                    </small>
                  </span>
                </div>
                <div className="price-parts">
                  ৳{platform.item} <small>+ ৳{platform.delivery}</small>
                </div>
                <div className="total-price">
                  <strong>৳{platform.total}</strong>
                  {isBest && <span>BEST DEAL</span>}
                </div>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Order from ${platform.name}`}
                  title={`Order on ${platform.name}`}
                >
                  <Icon name="arrow" size={17} />
                </a>
              </div>
            );
          })}
      </div>

      <div className="card-footer cursor-pointer" onClick={onInspectBreakdown}>
        <span>
          <Icon name="sparkle" size={14} /> Best choice saves you <strong>৳{savings}</strong>
        </span>
        <span className="hover:underline flex items-center gap-1">
          <span>View breakdown</span>
          <Icon name="chevron" size={13} />
        </span>
      </div>
    </article>
  );
}

export default App;
