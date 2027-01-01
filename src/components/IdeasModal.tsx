import { Icon } from "./Icon";

interface IdeasModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IdeasModal({ isOpen, onClose }: IdeasModalProps) {
  if (!isOpen) return null;

  const ideas = [
    {
      title: "1. Multi-Item Cart & Basket Optimizer",
      tag: "High Value Feature",
      desc: "Like Trivago comparing package deals, allow foodies to build an entire meal (e.g. 2 Burgers + 1 Fries + 2 Cokes). The optimizer calculates whether ordering all items from Pathao, Foodpanda, or Foodi gives the cheapest overall checkout after tiered vouchers and combined delivery charges.",
      icon: "bag",
    },
    {
      title: "2. Dhaka Weather & Rain Surge Tracker",
      tag: "Dhaka Essential",
      desc: "During heavy Dhaka rains, Pathao and Foodpanda delivery fees frequently surge from ৳30 up to ৳80–120. A live surge radar alerts users when a platform drops its rain surge or provides free delivery, saving ৳50–৳90 instantly.",
      icon: "clock",
    },
    {
      title: "3. Fintech & Mobile Money Cashback Engine",
      tag: "Payment Perks",
      desc: "Integrate daily mobile wallet campaigns (bKash 15% cashback on Pathao Food, Nagad ৳30 voucher on Foodpanda, City Bank Amex 20% on Foodi). Show the real 'Net Out-of-Pocket Cost' based on the user's preferred payment method.",
      icon: "percent",
    },
    {
      title: "4. Subscription ROI Calculator (PandaPro vs Pathao Points)",
      tag: "Trivago Analytics",
      desc: "Analyze if the user should pay for PandaPro (৳99/mo) or focus on Pathao Points. The calculator predicts annual savings based on how often they order from Dhanmondi, Gulshan, Banani, or Uttara.",
      icon: "sparkle",
    },
    {
      title: "5. Real-Time Price Drop Alerts & Wishlist",
      tag: "Engagement",
      desc: "Users set a target price (e.g., 'Notify me when Sultan's Dine Basmati Kacchi is under ৳450 in Dhanmondi'). When any platform runs a flash deal or coupon, send an instant browser or SMS notification.",
      icon: "bell",
    },
    {
      title: "6. AI Craving Concierge (Powered by Gemini)",
      tag: "Smart Search",
      desc: "Allow natural conversational queries like: 'Find me the best rated beef burger under ৳350 in Gulshan that delivers within 30 minutes.' AI extracts dishes, compares all 3 platforms, and highlights the winner.",
      icon: "sparkle",
    },
  ];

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
          <button onClick={onClose} className="p-1 absolute top-5 right-5 text-white/70 hover:text-white rounded-full hover:bg-white/10">
            <Icon name="x" size={20} />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 bg-[#d8ef71] text-[#17382d] rounded-lg">
              <Icon name="sparkle" size={18} />
            </span>
            <h3 className="font-serif text-xl font-bold">The Trivago for Food: Strategic Ideas & Vision</h3>
          </div>
          <p className="text-emerald-100 text-xs">
            How to scale Shad into Bangladesh's dominant food comparison engine
          </p>
        </div>

        {/* Ideas List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {ideas.map((idea, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-gray-200 bg-[#fbf9f4] hover:border-[#17382d] transition"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-[#17382d] flex items-center gap-2">
                  <Icon name={idea.icon as any} size={16} className="text-[#e16b32]" />
                  {idea.title}
                </span>
                <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-[#d8ef71] text-[#164c3b]">
                  {idea.tag}
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{idea.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#17382d] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-[#122e25] transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
