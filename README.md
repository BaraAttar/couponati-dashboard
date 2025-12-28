# Couponati Admin Dashboard

A modern, responsive admin dashboard for managing stores, coupons, categories, and banners. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI (Radix Primitives)
- **State Management:** Zustand
- **Data Fetching:** Axios (with custom interceptors)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Notifications:** Sonner

## ✨ Features & Gallery

### 📊 Dashboard & Analytics
Gain insights with a comprehensive overview of platform performance.
- **KPI Cards:** View total active stores, coupons, users, and interactions.
- **Analytics:** Interactive area chart visualization for page views vs. actions.
- **Top Coupons:** Filterable list of best-performing coupons (All time, Current Month, Last Month).

<img src="./public/screenshots/dashboard-overview.png" width="800" alt="Dashboard Overview" />


### 🏪 Store Management
Efficiently manage store data with advanced table features.
- **CRUD Operations:** Create, Read, Update, and Delete stores.
- **Search & Pagination:** Server-side search and pagination.
- **Store Details:** Dedicated view for store metadata and associated coupons.
- **Status Indicators:** Visual cues for active/inactive states.

<img src="./public/screenshots/stores-table.png" width="800" alt="Stores Table" />


### 📝 Bilingual Forms
Designed for content management in multiple languages.
- **Multi-language Support:** Dedicated input fields for Arabic and English names/descriptions.
- **Form Handling:** Controlled inputs with validation and loading states.

<img src="./public/screenshots/category-form.png" width="300" alt="Create Category Form" />


### 🎟️ Coupon Management
- **Store-specific Coupons:** Create and manage coupons directly within a store's context.
- **Coupon Controls:** Set discount percentages, expiry dates, usage counts, and active status.
- **Clipboard:** Quick copy functionality for coupon codes.

### 📂 Category & Banner Management
- **Category Visualization:** View categories and their associated store counts.
- **Banner Carousel:** Manage promotional banners (Image URL, Target Link, Order).
- **Image Zoom:** Built-in click-to-zoom functionality for banner previews.

### 🔐 Authentication & Security
- **Admin Login/Register:** Secure authentication using JWT.
- **Middleware Protection:** Route protection via `proxy.ts` to validate tokens.
- **Persisted Session:** Auth state persistence using Zustand.

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/BaraAttar/couponati-dashboard.git
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   JWT_SECRET=your_jwt_secret_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- **`src/app`**: Next.js App Router pages and layouts.
- **`src/app/features`**: Feature-based architecture (Auth, Stores, Coupons, Banners, Dashboard). Each feature contains its own components, hooks, services, and types.
- **`src/components/ui`**: Reusable UI components (Shadcn UI).
- **`src/proxy.ts`**: Middleware logic for route protection and token verification.
- **`src/lib`**: Utility functions (`cn`, utils).

## 🎨 UI/UX Details

- **Responsive Sidebar:** Collapsible sidebar for navigation.
- **Skeleton Loading:** Custom loading skeletons for tables and forms.
- **Dark/Light Mode:** Support via Tailwind config (class strategy).