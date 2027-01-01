# 🍔 SHAD (স্বাদ) — Bangladesh Food Price Comparison Engine
### *The "Trivago" for Online Food Delivery in Bangladesh*

SHAD is an intelligent, multi-platform food price comparison platform that empowers Bangladeshi foodies to compare menu item prices, delivery charges, arrival times, and active promo coupons across **Pathao Food**, **foodpanda Bangladesh**, and **Foodi BD** side-by-side in one place.

---

## 🚀 Quick Start: Running the Fullstack App

You can run the fullstack application (Backend API + Frontend UI) directly using any of the following:

### 1. NPM / PNPM Command:
```bash
pnpm run run_fullstack
# or
npm run run_fullstack
```

### 2. Double-Click or Terminal Scripts:
- **Windows Batch file**: Double click `run_fullstack.bat` or run `.\run_fullstack.bat`
- **PowerShell**: `.\run_fullstack.ps1`
- **Linux / Mac / Bash**: `./run_fullstack.sh`

---

## 🔑 Default Credentials

### 🛡️ Administrator Account:
- **Email:** `admin@shad.com`
- **Password:** `Admin123!`
- **Capabilities:** Access the full **Admin Control Center**, add/edit food items and prices across Pathao/Foodpanda/Foodi, create and manage coupon codes, trigger live platform sync crawlers, and manage registered users.

### 👤 Demo Foodie Account:
- **Email:** `foodie@shad.com`
- **Password:** `User123!`
- **Capabilities:** Save favorite dishes to database, receive location-based delivery fee calculations, calculate net coupon savings.

*(One-click demo login buttons are also available on the login modal!)*

---

## 🗄️ Database Architecture & PostgreSQL Setup

SHAD includes **native PostgreSQL support** with a complete DDL schema (`backend/src/db/schema.sql`) and migration runner, plus a high-performance auto-persistent store fallback if PostgreSQL is not currently running.

### Using PostgreSQL (Recommended for Production):
1. Make sure your PostgreSQL server is running (Port 5432).
2. Create the database:
   ```sql
   CREATE DATABASE shad_food_db;
   ```
3. Configure your connection string in `.env`:
   ```env
   DATABASE_URL=postgresql://postgres:<your_password>@localhost:5432/shad_food_db
   ```
4. When you start the server, SHAD will automatically connect, execute all table DDLs, create indexes, and seed initial vendors and dishes!

### Built-in Resilient Fallback:
If PostgreSQL credentials differ or the service is temporarily paused, SHAD automatically runs using its built-in persistent storage engine in `./backend/data/db_store.json`. Data persists across restarts without crashing!

---

## 🌐 In-Depth Platform & Vendor Coverage

SHAD models the authentic Bangladeshi online food delivery ecosystem:

| Platform | Domain | Base Delivery Fee | Peak Features | Sample Vouchers |
| :--- | :--- | :--- | :--- | :--- |
| **Pathao Food** | `food.pathao.com` | ৳30 – ৳45 | Fastest fleet, distance-based pricing, Pathao Points | `PATHAO50`, `FREEDEL`, `PATHAOPOINTS` |
| **foodpanda BD** | `foodpanda.com.bd` | ৳25 – ৳39 | PandaPro Free Delivery, nationwide vendor reach | `FPPROMO`, `PANDAPRO`, `BKASH25` |
| **Foodi BD** | `foodibd.com` | ৳25 – ৳40 | US-Bangla Group backing, frequent flat discounts | `FOODI100`, `FOODIFAST`, `USBFREE` |

### Dhaka Vendors & Chains Covered:
- **Sultan’s Dine** (Dhanmondi, Gulshan, Banani, Uttara, Mirpur) — Basmati Kacchi Biryani & Borhani
- **Kacchi Bhai** (Dhanmondi, Mirpur, Mohammadpur) — Special Basmati Kacchi
- **Chillox** (Banani, Dhanmondi, Khilgaon, Uttara) — Classic Smash Beef Burger
- **Takeout** (Dhanmondi, Banani, Uttara, Bailey Road) — Original Beef Burger with Cheese
- **Madchef** (Banani, Dhanmondi) — Dhaka Delight Artisan Burger
- **Pizza Hut Bangladesh** (Nationwide) — Chicken Supreme Pan Pizza
- **Star Kabab & Restaurant** (Dhanmondi, Banani) — Special Mutton Kabab with Naan
- **Khanas** (Khilgaon, Dhanmondi) — Crispy Chicken Platters & Subs
- **Kiyoshi** (Gulshan 2) — Spicy Chicken Miso Ramen
- **Dhaba** (Banani) — Paneer Butter Masala Combo

---

## 💡 Trivago-Inspired Expansion Ideas for SHAD

1. **Multi-Item Cart & Basket Optimizer**:
   - Like Trivago comparing package bundles, allow users to add multiple dishes (e.g. 2 Burgers + 1 Fries + 2 Cokes). The optimizer evaluates whether splitting or buying together on Pathao, Foodpanda, or Foodi delivers the lowest total checkout after tiered vouchers and combined delivery charges.

2. **Dhaka Weather & Rain Surge Tracker**:
   - Monsoon rains in Dhaka cause delivery fees on Pathao/Foodpanda to spike from ৳30 to ৳80–120. A live surge monitor notifies foodies when surge fees normalize or when another platform offers flat delivery during rain.

3. **Fintech & Mobile Wallet Cashback Engine**:
   - Aggregate daily payment method perks: bKash 15% cashback on Pathao Food, Nagad ৳30 discount on Foodpanda, and City Bank Amex 20% cashback on Foodi. Calculate the true *net out-of-pocket price*.

4. **Subscription ROI Calculator (PandaPro vs Pathao Points)**:
   - Provide an interactive calculator where users enter their monthly delivery orders to see whether paying ৳99/month for PandaPro actually saves them money.

5. **Real-time Price Drop Alerts**:
   - Users can save their favorite dish and set a target price (e.g. "Alert me when Sultan's Dine Kacchi is under ৳460 in Dhanmondi").

6. **AI Craving Concierge (Gemini-Powered)**:
   - Natural language search: *"Find me the best rated beef burger under ৳350 in Gulshan that delivers in under 30 minutes."*
