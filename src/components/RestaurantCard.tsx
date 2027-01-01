import React from "react";
import { Icon } from "./Icon";
import { Restaurant } from "../api";
import pathaoFoodLogo from "../assets/brands/pathao-food.webp";
import foodpandaLogo from "../assets/brands/foodpanda.svg";
import foodiLogo from "../assets/brands/foodi.png";

interface RestaurantCardProps {
  restaurant: Restaurant;
  searchQuery?: string;
  onSelect: (restaurantId: number, branchId?: number) => void;
}

export function RestaurantCard({ restaurant, searchQuery, onSelect }: RestaurantCardProps) {
  const q = searchQuery?.trim().toLowerCase() || "";
  const nearestBranch = restaurant.nearest_branch || restaurant.branches?.[0];
  const totalBranches = restaurant.branches_count || restaurant.branches?.length || 1;

  return (
    <article className="bg-white rounded-3xl border border-[#ece8df] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
      {/* Top Banner / Logo */}
      <div className="p-5 pb-3">
        <div className="flex items-start gap-3.5">
          <img
            src={restaurant.logo_url}
            alt={restaurant.name}
            className="w-14 h-14 rounded-2xl object-cover border border-gray-100 shadow-xs flex-shrink-0 group-hover:scale-105 transition duration-300"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <h3 className="font-serif text-lg font-bold text-[#17382d] truncate group-hover:text-emerald-800 transition">
                {restaurant.name}
              </h3>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full flex-shrink-0">
                <Icon name="star" size={13} filled />
                <span>{restaurant.rating}</span>
              </div>
            </div>
            <p className="text-xs text-[#5b6d66] line-clamp-1 mt-0.5 font-medium">
              {restaurant.cuisine}
            </p>
            <div className="text-[11px] text-gray-400 mt-1">
              {restaurant.reviews_count} Dhaka foodie reviews
            </div>
          </div>
        </div>
      </div>

      {/* Branches & Outlets Info */}
      <div className="px-5 py-3.5 bg-[#faf9f5] border-y border-gray-100 flex flex-col gap-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-[#17382d] flex items-center gap-1.5">
            <Icon name="store" size={14} className="text-emerald-700" />
            <span>{totalBranches} Outlets in Dhaka:</span>
          </span>
          {restaurant.distance_km !== undefined && (
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
              <Icon name="location" size={11} className="text-emerald-700" />
              <span>{restaurant.distance_km} km away</span>
            </span>
          )}
        </div>

        {/* Outlets badges cloud */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {(restaurant.branches || []).map((branch) => {
            const isMatch =
              q.length > 0 &&
              (branch.name.toLowerCase().includes(q) ||
                branch.area.toLowerCase().includes(q) ||
                branch.address.toLowerCase().includes(q));
            const isNearest = nearestBranch && branch.id === nearestBranch.id;

            return (
              <span
                key={branch.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(restaurant.id, branch.id);
                }}
                className={`text-[11px] px-2.5 py-1 rounded-lg transition flex items-center gap-1 cursor-pointer ${
                  isMatch
                    ? "bg-amber-400 text-amber-950 font-bold border border-amber-500 shadow-xs ring-2 ring-amber-300/60"
                    : isNearest
                    ? "bg-emerald-600 text-white font-bold shadow-xs hover:bg-emerald-700"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/50 font-medium"
                }`}
                title={`${branch.address} • Hours: ${branch.opening_hours} (Click to select branch)`}
              >
                <span>{branch.name}</span>
                {branch.distance_km !== undefined && (
                  <span
                    className={`text-[10px] ${
                      isMatch
                        ? "text-amber-900 font-bold"
                        : isNearest
                        ? "text-emerald-100"
                        : "text-gray-400 font-normal"
                    }`}
                  >
                    ({branch.distance_km}km)
                  </span>
                )}
                {isMatch && <span className="text-[9px] uppercase tracking-wider font-extrabold ml-0.5">Match</span>}
              </span>
            );
          })}
        </div>

        {nearestBranch && (
          <div className="text-[11px] text-gray-500 truncate flex items-center gap-1 pt-1 border-t border-gray-100/80">
            <span className="text-emerald-700 font-bold">Closest Outlet:</span>
            <span className="truncate text-gray-700 font-medium">
              {nearestBranch.name} — {nearestBranch.address}
            </span>
          </div>
        )}
      </div>

      {/* Platforms & Action Footer */}
      <div className="p-5 pt-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold text-gray-400 mr-0.5">Apps:</span>
          <img src={pathaoFoodLogo} alt="Pathao" className="w-4 h-4 object-contain" title="Available on Pathao Food" />
          <img src={foodpandaLogo} alt="foodpanda" className="w-4 h-4 object-contain" title="Available on foodpanda" />
          <img src={foodiLogo} alt="Foodi" className="w-4 h-4 object-contain" title="Available on Foodi" />
        </div>

        <button
          onClick={() => onSelect(restaurant.id, nearestBranch?.id)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#17382d] hover:bg-[#103026] text-white text-xs font-bold transition shadow-xs cursor-pointer group-hover:translate-x-0.5"
        >
          <span>Select Branch & Menu</span>
          <Icon name="arrow" size={13} />
        </button>
      </div>
    </article>
  );
}
