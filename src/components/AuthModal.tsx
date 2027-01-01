import React, { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { api, User } from "../api";
import shadLogo from "../assets/shad-logo.jpg";
import { DHAKA_ZONES } from "../dhakaLocations";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
  initialTab?: "login" | "register" | "admin";
}

export function AuthModal({
  isOpen,
  onClose,
  onSuccess,
  initialTab = "login",
}: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "register" | "admin">(initialTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Dhanmondi, Dhaka");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Synchronize active tab whenever initialTab or modal visibility changes
  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setError(null);
      setSuccessMsg(null);
    }
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (tab === "register") {
        const res = await api.register({
          name,
          email,
          password,
          phone,
          default_location: location,
        });
        if (res.success) {
          setSuccessMsg("Registration successful! Welcome to Shad.");
          setTimeout(() => {
            onSuccess(res.user);
            onClose();
          }, 800);
        } else {
          setError(res.message || "Registration failed. Try again.");
        }
      } else {
        // Login or Admin Login
        const res = await api.login(email, password);
        if (res.success) {
          if (tab === "admin" && res.user.role !== "admin") {
            setError("Account authenticated, but does not have Admin privileges.");
            setLoading(false);
            return;
          }
          setSuccessMsg(`Welcome back, ${res.user.name}!`);
          setTimeout(() => {
            onSuccess(res.user);
            onClose();
          }, 800);
        } else {
          setError(res.message || "Invalid credentials. Please try again.");
        }
      }
    } catch (err: any) {
      setError("Network or server connection failed. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  function autofillDemoUser() {
    setEmail("foodie@shad.com");
    setPassword("User123!");
    setError(null);
  }

  function autofillDemoAdmin() {
    setEmail("admin@shad.com");
    setPassword("Admin123!");
    setError(null);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 popup-backdrop p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-900/10 popup-modal">
        {/* Modal Header */}
        <div className="bg-[#17382d] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
            aria-label="Close"
          >
            <Icon name="x" size={20} />
          </button>
          <div className="flex items-center gap-3 mb-1">
            <img
              src={shadLogo}
              alt="Shad Logo"
              className="w-10 h-10 object-cover rounded-xl border border-white/20 shadow-xs"
            />
            <span className="font-serif text-2xl font-bold tracking-tight text-white">
              Shad<span className="text-[#e16b32]">.</span>
            </span>
          </div>
          <p className="text-emerald-100 text-xs">
            {tab === "admin"
              ? "Platform Admin Control Center"
              : "Compare prices & unlock exclusive deals across Dhaka"}
          </p>

          {/* Navigation Tabs */}
          <div className="flex mt-4 bg-emerald-950/40 p-1 rounded-xl text-xs font-medium">
            <button
              type="button"
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === "login" ? "bg-white text-[#17382d] font-bold shadow-xs" : "text-emerald-100 hover:text-white"
              }`}
              onClick={() => {
                setTab("login");
                setError(null);
              }}
            >
              Log In
            </button>
            <button
              type="button"
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === "register" ? "bg-white text-[#17382d] font-bold shadow-xs" : "text-emerald-100 hover:text-white"
              }`}
              onClick={() => {
                setTab("register");
                setError(null);
              }}
            >
              Sign Up
            </button>
            <button
              type="button"
              className={`flex-1 py-1.5 rounded-lg transition ${
                tab === "admin" ? "bg-[#d8ef71] text-[#164c3b] font-bold shadow-xs" : "text-emerald-100 hover:text-white"
              }`}
              onClick={() => {
                setTab("admin");
                setError(null);
              }}
            >
              Admin Portal
            </button>
          </div>
        </div>

        {/* Modal Form */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <Icon name="info" size={16} />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <Icon name="check" size={16} />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {tab === "register" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                    <Icon name="user" size={13} className="text-gray-500" />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#164c3b] focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                    <Icon name="phone" size={13} className="text-gray-500" />
                    <span>Phone Number (Optional)</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#164c3b] focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                      <Icon name="location" size={13} className="text-gray-500" />
                      <span>Delivery Location</span>
                    </label>
                    <span className="text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      Entire Dhaka Covered
                    </span>
                  </div>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#164c3b] focus:border-transparent outline-none transition cursor-pointer"
                  >
                    {DHAKA_ZONES.map((zone) => (
                      <optgroup key={zone.name} label={`── ${zone.name} ──`}>
                        {zone.areas.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                <Icon name="mail" size={13} className="text-gray-500" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tab === "admin" ? "Enter your admin email" : "Enter your email"}
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#164c3b] focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                <Icon name="lock" size={13} className="text-gray-500" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#164c3b] focus:border-transparent outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition shadow-md flex items-center justify-center gap-2 mt-4 cursor-pointer ${
                tab === "admin"
                  ? "bg-[#17382d] hover:bg-[#122e25] text-white"
                  : "bg-[#e16b32] hover:bg-[#cf5d27] text-white"
              } ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              {loading ? (
                <>
                  <Icon name="refresh" size={16} className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : tab === "register" ? (
                "Sign Up"
              ) : tab === "admin" ? (
                "Sign in to Admin Dashboard"
              ) : (
                "Log In"
              )}
            </button>

            {/* Quick Switch Link between Log In and Sign Up */}
            <div className="text-center pt-2 text-xs text-gray-600">
              {tab === "login" && (
                <p>
                  Don't have an account yet?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setTab("register");
                      setError(null);
                    }}
                    className="font-bold text-[#e16b32] hover:underline cursor-pointer ml-1"
                  >
                    Sign Up
                  </button>
                </p>
              )}
              {tab === "register" && (
                <p>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setTab("login");
                      setError(null);
                    }}
                    className="font-bold text-[#164c3b] hover:underline cursor-pointer ml-1"
                  >
                    Log In
                  </button>
                </p>
              )}
              {tab === "admin" && (
                <p>
                  Need foodie access instead?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setTab("login");
                      setError(null);
                    }}
                    className="font-bold text-[#164c3b] hover:underline cursor-pointer ml-1"
                  >
                    Log In
                  </button>
                </p>
              )}
            </div>
          </form>

          {/* Quick Demo Autofill Helpers */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
            <span className="text-[11px] text-gray-400 uppercase tracking-wider text-center font-semibold">
              Quick One-Click Demo Access
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={autofillDemoUser}
                className="flex-1 py-1.5 px-2.5 rounded-lg border border-emerald-700/20 text-[#17382d] text-xs font-medium hover:bg-emerald-50 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Icon name="user" size={14} className="text-emerald-700" />
                <span>Foodie (Demo)</span>
              </button>
              <button
                type="button"
                onClick={autofillDemoAdmin}
                className="flex-1 py-1.5 px-2.5 rounded-lg border border-amber-600/30 text-[#e16b32] text-xs font-medium hover:bg-amber-50 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Icon name="key" size={14} className="text-amber-600" />
                <span>Admin (Demo)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
