import { Icon } from "./Icon";
import { FoodItem } from "../api";

interface PriceBreakdownModalProps {
  food: FoodItem | null;
  onClose: () => void;
  location: string;
}

export function PriceBreakdownModal({ food, onClose, location }: PriceBreakdownModalProps) {
  if (!food) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 overflow-hidden popup-modal">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
              Full Price Breakdown
            </span>
            <h3 className="font-serif text-xl font-bold mt-1 text-[#17382d]">{food.name}</h3>
            <span className="text-xs text-gray-500">
              {food.restaurant} • Delivering to <strong className="text-gray-800">{location}</strong>
            </span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100">
            <Icon name="x" size={20} />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="my-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 font-bold uppercase text-[10px]">
                <th className="py-2.5">Item Cost Breakdown</th>
                <th className="py-2.5 text-[#e63a43]">Pathao Food</th>
                <th className="py-2.5 text-[#d70f64]">foodpanda</th>
                <th className="py-2.5 text-[#ef6a24]">Foodi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              <tr>
                <td className="py-3 text-gray-700">Menu Item Price</td>
                {food.platforms.map((p) => (
                  <td key={p.name} className="py-3 font-semibold">
                    ৳{p.item}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-gray-700">Area Delivery Fee</td>
                {food.platforms.map((p) => (
                  <td key={p.name} className="py-3 text-gray-600">
                    +৳{p.delivery}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-gray-700">Platform Convenience Fee</td>
                {food.platforms.map((p) => (
                  <td key={p.name} className="py-3 text-gray-600">
                    +৳{p.platform_fee || 0}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-gray-700">Delivery Arrival Speed</td>
                {food.platforms.map((p) => (
                  <td key={p.name} className="py-3 text-gray-600 font-semibold">
                    {p.eta}
                  </td>
                ))}
              </tr>
              <tr className="bg-emerald-50/70 font-bold text-sm">
                <td className="py-3.5 px-2 text-[#17382d]">Total Checkout Estimate</td>
                {food.platforms.map((p) => {
                  const isLowest = p.total === food.bestDeal.minTotal;
                  return (
                    <td key={p.name} className="py-3.5 px-2 text-base">
                      ৳{p.total}
                      {isLowest && (
                        <span className="block text-[10px] text-emerald-800 bg-[#d8ef71] px-1.5 py-0.5 rounded-sm font-extrabold w-fit mt-0.5">
                          BEST VALUE
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer with direct links */}
        <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
          <span className="text-[11px] text-gray-500 font-medium">Complete order directly on winner platform:</span>
          <div className="grid grid-cols-3 gap-2">
            {food.platforms.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 rounded-xl border border-gray-200 text-center text-xs font-bold hover:border-gray-400 transition flex items-center justify-center gap-1.5"
              >
                <span>{p.name}</span>
                <Icon name="externalLink" size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
