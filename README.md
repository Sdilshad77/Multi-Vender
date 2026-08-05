# TradeHub — Multi-Vendor B2B Marketplace

A full-stack B2B wholesale marketplace where suppliers list products with MOQs (minimum order quantities) and buyers send inquiries instead of direct checkout. Includes a supplier onboarding flow, admin approval/blocking, and an inquiry-based negotiation system.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
  - [1. Prerequisites](#1-prerequisites)
  - [2. Environment Setup](#2-environment-setup)
  - [3. Install & Run](#3-install--run)
  - [4. Seed Data](#4-seed-data)
- [Demo Accounts](#demo-accounts)
- [API Reference](#api-reference)
- [API Documentation (Postman)](#api-documentation-postman)
- [Deployment](#deployment)
- [Key Notes](#key-notes)

## Tech Stack

**Frontend**
- React 18 + Vite
- Redux Toolkit (state) + RTK Query (API)
- React Router v6
- Tailwind CSS v4 (tokens in `src/index.css`)
- Lucide React (icons)

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose 9
- JWT authentication (HTTP-only cookie + Bearer)
- Multer + Cloudinary (image uploads)
- Express Validator (input validation)
- Google Gemini API (product description generation)

## Features

### Public
- Product catalog with search, category/brand filters, price range, MOQ filters, sorting (`price_asc`, `price_desc`, newest), pagination
- Public supplier profiles and categories

### Roles (3)
| Role | Capabilities |
|------|--------------|
| **Admin** | Dashboard stats, manage users (block/unblock), approve/reject suppliers, manage all products & categories |
| **Supplier** | Company profile (GST, logo upload), add/update/delete products, Live/Unavailable toggle, inquiry inbox with replies, supplier dashboard stats |
| **Buyer** | Browse catalog, send product inquiries, track inquiry status, view supplier profiles, update own profile |

### Key flows
- **Supplier onboarding:** Supplier registers → creates company profile → admin approves → profile becomes publicly visible
- **Inquiries:** Buyer sends inquiry on a product → supplier replies and manages status (Open / Contacted / Negotiating / Closed)
- **Images:** Products and logos upload to Cloudinary; deleting a product also deletes its Cloudinary images
- **Blocking:** Blocked users cannot log in or use the API

## Folder Structure

```
Multi-Vendor/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── api/                # API client (axios) + RTK Query
│   │   ├── components/         # Shared UI (Modal, ConfirmDialog, cards, nav…)
│   │   ├── features/           # Redux slices (auth, products, suppliers…)
│   │   ├── pages/              # Public pages
│   │   │   ├── admin/          # Admin panel pages
│   │   │   ├── supplier/       # Supplier panel pages
│   │   │   └── buyer/          # Buyer pages
│   │   ├── App.jsx             # Routes + role-guarded layouts
│   │   └── index.css           # Tailwind v4 tokens + global styles
│   └── .env.example
├── server/
│   ├── server/                 # Express app
│   │   ├── config/             # DB + Cloudinary config
│   │   ├── controllers/        # Route handlers
│   │   ├── middleware/         # Auth, role guard, upload, error handler
│   │   ├── models/             # Mongoose models
│   │   ├── routes/             # API routes
│   │   └── server.js           # Entry point
│   ├── scripts/seed.js         # Database seed script
│   ├── postman/                # Postman collection + environment
│   └── .env.example
└── README.md
```

## Getting Started

### 1. Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A Cloudinary account for image uploads (optional for local dev — uploads require it)
- A Google Gemini API key (optional — only used by the "Generate description" helper)

### 2. Environment Setup

**Server** — copy and fill:

```bash
cd server
cp .env.example .env   # Windows: copy .env.example .env
```

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/tradehub
NODE_ENV=development
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE=7d
GEMINI_API_KEY=your_key_optional
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

**Client** — copy and fill:

```bash
cd client
cp .env.example .env   # Windows: copy .env.example .env
```

```env
VITE_API_URL=http://localhost:8080/api
```

### 3. Install & Run

```bash
# Server (http://localhost:8080)
cd server
npm install
npm run dev

# Client (http://localhost:5173) — separate terminal
cd client
npm install
npm run dev
```

### 4. Seed Data

Populates 3 users, 5 categories and 8 products:

```bash
cd server
npm run seed
```

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@tradehub.in` | `Admin@123` |
| Supplier | `supplier@demo.in` | `Supplier@123` |
| Buyer | `buyer@demo.in` | `Buyer@123` |

## API Reference

Base URL: `http://localhost:8080/api`

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | — | Register (body: name, email, password, role, phone) |
| POST | `/auth/login` | — | Login, sets JWT cookie + returns token |
| POST | `/auth/logout` | ✓ | Logout |
| GET | `/auth/profile` | ✓ | Get my profile |
| PUT | `/auth/profile` | ✓ | Update my profile (name, phone) |

### Categories
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/categories` | — | List (paginated) |
| GET | `/categories/:id` | — | Single category |
| POST | `/categories` | Admin | Create |
| PUT | `/categories/:id` | Admin | Update |
| DELETE | `/categories/:id` | Admin | Delete |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/products` | — | Search/filter/sort/paginate. Query: `keyword, category, brand, minPrice, maxPrice, moq, page, limit, sort` (`price_asc`, `price_desc`, empty = newest) |
| GET | `/products/:id` | — | Product detail |
| POST | `/products` | Supplier | Create (multipart/form-data, `images[]`) |
| GET | `/products/my-products` | Supplier | My products |
| PUT | `/products/:id` | Supplier (owner) | Update (incl. `status` live toggle) |
| DELETE | `/products/:id` | Supplier (owner) | Delete |

### Suppliers
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/suppliers` | — | Verified supplier list |
| GET | `/suppliers/:id` | — | Public supplier profile |
| GET | `/suppliers/dashboard` | Supplier | Dashboard stats |
| POST | `/suppliers/profile` | Supplier | Create company profile (multipart, `logo`) |
| GET | `/suppliers/profile` | Supplier | My company profile |
| PUT | `/suppliers/profile` | Supplier | Update company profile |
| DELETE | `/suppliers/:id` | Admin | Delete supplier (by supplier profile id) |

### Inquiries
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/inquiries` | Buyer | Send inquiry (body: product, message) |
| GET | `/inquiries/my` | Buyer | My inquiries |
| GET | `/inquiries/supplier` | Supplier | Inquiries received |
| PUT | `/inquiries/:id/reply` | Supplier (owner) | Reply |
| PUT | `/inquiries/:id/status` | Supplier/Admin | Update status (Open/Contacted/Negotiating/Closed) |

### Admin
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/admin/dashboard` | Admin | Stats (users, suppliers, products, inquiries) |
| GET | `/admin/users` | Admin | All users |
| PUT | `/admin/users/:id/block` | Admin | Block user |
| PUT | `/admin/users/:id/unblock` | Admin | Unblock user |
| GET | `/admin/suppliers` | Admin | All suppliers (with profiles) |
| PUT | `/admin/suppliers/:userId/approve` | Admin | Approve supplier (User id) |
| PUT | `/admin/suppliers/:userId/reject` | Admin | Reject supplier (User id) |
| GET | `/admin/products` | Admin | All products |
| DELETE | `/admin/products/:id` | Admin | Delete any product |

## API Documentation (Postman)

Collection with all endpoints, example payloads and an environment file:

```
server/postman/TradeHub-B2B-Marketplace.postman_collection.json
server/postman/TradeHub-Env.postman_environment.json
```

1. Open Postman → **Import** → select both files
2. In the environment dropdown pick `TradeHub Local`
3. Login as any demo account and copy the returned token into the `token` variable
4. Fill `categoryId`, `productId`, `supplierId`, etc. from response bodies as needed

## Deployment

**Backend (Render/Railway/Fly.io)**
- Build command: `npm install`
- Start command: `npm start`
- Set all server env vars in the platform dashboard (never commit `.env`)

**Frontend (Vercel/Netlify)**
- Build command: `npm run build` (in `client/`)
- Output directory: `client/dist`
- Set `VITE_API_URL` to your deployed backend URL
- Add `RewriteRule`/SPA fallback so client-side routes work (Vercel: `vercel.json` with a catch-all rewrite to `/index.html`)

## Key Notes

- JWT is issued on login; the API also accepts `Authorization: Bearer <token>` for tooling like Postman
- Images upload to Cloudinary — for local dev without credentials, product creation with files will fail until configured
- Inquiry statuses: `Pending` → `Replied` → `Closed` (supplier replies set it to `Replied`; status can also be reset back to `Pending` to reopen)
- Blocked users get `403` on login and every authenticated request
