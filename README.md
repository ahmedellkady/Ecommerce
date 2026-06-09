# Prime Menswear E-Commerce

Full-stack menswear e-commerce application built with **Angular** on the frontend and **Express.js + MongoDB** on the backend. The project supports product browsing, authentication, checkout, order management, user management, admin dashboard features, and Stripe checkout integration.

## Project Video

https://drive.google.com/file/d/1Q7tPGrHqylyH6ieSCTxAcFhifHilgrfk/view?usp=sharing

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture / Folder Structure](#architecture--folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Frontend Configuration](#frontend-configuration)
- [Backend Configuration](#backend-configuration)
- [API Reference](#api-reference)
- [Usage Examples](#usage-examples)
- [UI Screens and Flows](#ui-screens-and-flows)
- [Notes for Developers](#notes-for-developers)
- [Screenshots](#screenshots)

## Overview

Prime Menswear is an e-commerce web application for browsing and buying men’s fashion products. The Angular frontend provides the public storefront, authentication pages, cart and checkout pages, profile page, and admin dashboard. The Express backend provides REST APIs for authentication, products, categories, users, orders, payments, authorization, logging, and error handling.

The frontend communicates with the backend through Angular services and a local development proxy. The backend connects to MongoDB using Mongoose and uses JWT for protected routes.

## Features

### Frontend Features

- Public storefront layout with home, products, sales, product details, and not-found pages.
- Product listing and product details pages.
- Product details image gallery with previous/next navigation, thumbnails, and dots.
- User login and registration pages.
- Authenticated cart, checkout, and profile routes.
- User profile page with current user information and order history.
- Local cart storage using browser `localStorage`.
- Admin dashboard protected by authentication and role-based authorization.
- Admin sections for dashboard overview, products, users, orders, and logout.
- API service layer for auth, products, categories, orders, users, and payments.
- Toast notifications using `ngx-toastr`.
- Font Awesome icon support.
- Angular standalone component structure.
- Angular proxy configuration for backend API requests.

### Backend Features

- Express.js REST API using ES modules.
- MongoDB database connection using Mongoose.
- User registration and login.
- Password hashing using `bcryptjs`.
- JWT authentication with role-based authorization for `USER` and `ADMIN`.
- Product CRUD operations.
- Category CRUD operations.
- Order creation, order listing, customer orders, order counts, order updates, and order deletion.
- Product stock validation and stock reduction when orders are created.
- Support for product variants and selected sizes.
- Stripe Checkout session creation and payment verification.
- User profile endpoint and admin user management endpoints.
- Request rate limiting using `express-rate-limit`.
- Request logging for write operations using a `Log` model.
- Centralized error handling and not-found handling.
- Reusable `ApiResponse`, `ApiError`, and async helper utilities.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend Framework | Angular `^21.2.0` |
| Frontend Language | TypeScript `~5.9.2` |
| Styling | CSS |
| Routing | Angular Router |
| HTTP Client | Angular `HttpClient` with `withFetch()` |
| Notifications | `ngx-toastr` |
| Icons | Font Awesome |
| Fonts | `@fontsource/dancing-script`, `@fontsource/playpen-sans` |
| Reactive Utilities | RxJS |
| Frontend Testing | Angular unit test builder + Vitest |
| Frontend Build Tooling | Angular CLI / `@angular/build` |
| Backend Runtime | Node.js |
| Backend Framework | Express `^5.2.1` |
| Database | MongoDB |
| ODM | Mongoose `^9.4.1` |
| Authentication | JSON Web Token / `jsonwebtoken` |
| Password Hashing | `bcryptjs` |
| Payments | Stripe Checkout |
| Security / Middleware | CORS, rate limiting, auth middleware, role middleware |
| Package Manager | npm |

## Architecture / Folder Structure

```text
project-root/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │   └── dbConfig.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── categoryController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── ProductController.js
│   │   └── user.controller.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   ├── notFoundHandler.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── Category.js
│   │   ├── Color.js
│   │   ├── Customer.js
│   │   ├── Log.js
│   │   ├── Order.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── categoryRouts.js
│   │   ├── index.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── ProductRoutes.js
│   │   └── users.js
│   └── utils/
│       ├── ApiError.js
│       ├── ApiResponse.js
│       ├── asyncHandler.js
│       └── order.helpers.js
└── frontend/
    ├── README.md
    ├── angular.json
    ├── package.json
    ├── proxy.conf.js
    ├── proxy.conf.json
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── tsconfig.spec.json
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.css
        └── app/
            ├── app.config.ts
            ├── app.routes.ts
            ├── core/
            │   ├── guards/
            │   ├── models/
            │   └── services/
            ├── pages/
            │   ├── adminpages/
            │   ├── auth-page/
            │   ├── checkout-page/
            │   ├── confirmation-page/
            │   ├── home/
            │   ├── layout/
            │   ├── not-found/
            │   ├── product-details/
            │   ├── products-page/
            │   ├── profile-page/
            │   └── sales/
            └── shared/
                ├── footer/
                └── product-card/
```

### Key Frontend Directories

| Path | Purpose |
|---|---|
| `src/app/core/guards` | Route guards for login and admin role protection. |
| `src/app/core/models` | TypeScript interfaces and types for auth, products, categories, orders, users, and shared API responses. |
| `src/app/core/services` | API access services for backend resources. |
| `src/app/pages` | Route-level screens for storefront, auth, checkout, profile, admin, and error pages. |
| `src/app/shared` | Reusable UI components such as footer and product card. |
| `proxy.conf.js` | Angular dev-server proxy for forwarding API calls to the backend. |
| `src/styles.css` | Global styles, CSS variables, shared buttons, admin table styles, and status chips. |

### Key Backend Directories

| Path | Purpose |
|---|---|
| `config/dbConfig.js` | Connects the backend to MongoDB using `MONGO_URI`. |
| `controllers` | Contains route handler logic for auth, products, categories, orders, users, and payments. |
| `middleware/auth.js` | Verifies JWT tokens and attaches the decoded user to `req.user`. |
| `middleware/authorize.js` | Restricts routes based on user roles. |
| `middleware/errorHandler.js` | Sends centralized error responses. |
| `middleware/notFoundHandler.js` | Handles unknown endpoints. |
| `middleware/rateLimiter.js` | Limits repeated requests from the same IP. |
| `models` | Mongoose schemas for customers, products, categories, colors, orders, and logs. |
| `routes` | Express route definitions grouped by resource. |
| `utils/order.helpers.js` | Builds order items, validates stock, normalizes status/payment method, and decreases stock after order creation. |
| `utils/ApiError.js` | Custom API error class. |
| `utils/ApiResponse.js` | Standard API response wrapper. |

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Angular CLI `21.2.7`
- MongoDB database, local or cloud-hosted
- Stripe account and secret key, required for online payment flow

Recommended versions based on the uploaded frontend README:

- Node.js: `v24.14.1`
- npm: `11.11.0`

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-root>
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/prime_menswear
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:4200
STRIPE_SECRET_KEY=replace_with_your_stripe_secret_key
```

### 4. Run the Backend

Development mode:

```bash
npm run dev
```

Production/start mode:

```bash
npm start
```

The backend should run on:

```text
http://localhost:3000
```

### 5. Install Frontend Dependencies

Open a second terminal:

```bash
cd frontend
npm install
```

### 6. Run the Frontend

```bash
npm start
```

Equivalent Angular CLI command:

```bash
ng serve
```

Then open:

```text
http://localhost:4200/
```

## Environment Variables

### Backend `.env`

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `PORT` | Yes | `3000` | Backend server port. |
| `MONGO_URI` | Yes | `mongodb://127.0.0.1:27017/prime_menswear` | MongoDB connection string. |
| `JWT_SECRET` | Yes | `mySecretKey` | Secret used to sign JWT tokens. |
| `JWT_EXPIRES_IN` | Yes | `7d` | Token expiration time. |
| `CLIENT_URL` | Yes | `http://localhost:4200` | Frontend URL allowed by CORS and used in Stripe redirect URLs. |
| `STRIPE_SECRET_KEY` | Required for payments | `sk_test_...` | Stripe secret key used to create and verify checkout sessions. |

Do not commit real secrets to GitHub. Add `.env` to `.gitignore`.

## Frontend Configuration

The Angular dev server uses proxy configuration to forward frontend API requests to the backend.

Backend target:

```text
http://localhost:3000
```

Proxied paths:

```text
/auth
/products
/users
/orders
/categories
```

Payment requests are configured separately in the frontend payment service:

```text
http://localhost:3000/api/payments
```

| Key / Setting | Current Value | Location | Notes |
|---|---:|---|---|
| App browser entrypoint | `src/main.ts` | `angular.json` | Angular application bootstrap file. |
| Dev API proxy | `http://localhost:3000` | `proxy.conf.js`, `proxy.conf.json` | Used for `/auth`, `/products`, `/users`, `/orders`, `/categories`. |
| Payment API URL | `http://localhost:3000/api/payments` | `src/app/core/services/payment.service.ts` | Hardcoded absolute URL. |
| App title | `Prime Menswear` | `src/index.html` | Browser document title. |
| Toast position | `toast-top-right` | `src/app/app.config.ts` | Configured through `ngx-toastr`. |
| Toast timeout | `3000` ms | `src/app/app.config.ts` | Configured through `ngx-toastr`. |
| Auth token storage key | `auth_token` | `src/app/core/services/auth.service.ts` | Stored in `localStorage`. |
| Auth user storage key | `auth_user` | `src/app/core/services/auth.service.ts` | Stored in `localStorage`. |
| Cart storage key | `cart` | Product details / checkout flow | Used for browser-local cart data. |

## Backend Configuration

### Backend Scripts

From the backend `package.json`:

```json
{
  "start": "node server.js",
  "dev": "node --watch server.js"
}
```

Run development server:

```bash
npm run dev
```

Run normal server:

```bash
npm start
```

### Backend Middleware Order

The backend applies the following main middleware and routes:

```text
CORS
JSON body parser
Payments route: /api/payments
Rate limiter
Logger
Main API router: /
Not found handler
Error handler
```

### Authentication Header

Protected endpoints expect the JWT token in the `Authorization` header.

```http
Authorization: <JWT_TOKEN>
```

The current backend reads the full value of `req.headers.authorization` directly, so send the raw token unless the auth middleware is updated to support `Bearer <token>` format.

## API Reference

### Standard Response Shape

Most backend responses use the custom `ApiResponse` class:

```ts
interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
  currentPage?: number;
  limit?: number;
  totalProducts?: number;
  totalPages?: number;
}
```

### Error Response Shape

Errors are handled by the centralized error handler:

```ts
interface ErrorResponse {
  success: false;
  message: string;
  errors?: unknown[];
  stack?: string;
}
```

In production, consider hiding the `stack` value from API responses.

## Authentication

Base path:

```text
/auth
```

| Method | Path | Auth | Request Body | Description |
|---|---|---|---|---|
| `POST` | `/auth/register` | No | `RegisterPayload` | Create a new user account and return user data with JWT token. |
| `POST` | `/auth/login` | No | `LoginPayload` | Login using email or username and return user data with JWT token. |

### RegisterPayload

```ts
interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  role?: 'USER' | 'ADMIN';
  name?: string;
  phone?: string;
}
```

### LoginPayload

```ts
interface LoginPayload {
  email?: string;
  username?: string;
  password: string;
}
```

### AuthData

```ts
interface AuthData {
  user: AuthUser;
  token: string;
}
```

### AuthUser

```ts
type UserRole = 'USER' | 'ADMIN';

interface AuthUser {
  _id: string;
  username: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## Products

Base path:

```text
/products
```

| Method | Path | Auth | Roles | Query / Body | Description |
|---|---|---|---|---|---|
| `GET` | `/products` | No | Public | `search`, `sort`, `page`, `limit` | Get products with optional search, sorting, and pagination. |
| `GET` | `/products/:id` | No | Public | Product ID | Get one product by ID. |
| `POST` | `/products/get-products-by-ids` | Yes | Logged-in user | `{ ids: string[] }` | Get multiple products by IDs. |
| `POST` | `/products` | Yes | Admin | `CreateProductPayload` | Create a product. |
| `PATCH` | `/products/:id` | Yes | Admin | `UpdateProductPayload` | Update a product. |
| `DELETE` | `/products/:id` | Yes | Admin | Product ID | Delete a product. |

### Product Model

```ts
interface ProductVariant {
  _id: string;
  size: string;
  stock: number;
}

interface IProduct {
  _id: string;
  title: string;
  brand: string;
  description: string;
  images: string[];
  price: number;
  rating: number;
  stock: number;
  category: ICategory | string;
  color: string | null;
  variants: ProductVariant[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### CreateProductPayload

```ts
interface CreateProductPayload {
  title: string;
  brand: string;
  description: string;
  price: number;
  images?: string[];
  stock?: number;
  category: string;
  color?: string;
  variants?: {
    size: string;
    stock: number;
  }[];
  isActive?: boolean;
}
```

### ProductQueryParams

```ts
interface ProductQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
```

## Categories

Base path:

```text
/categories
```

| Method | Path | Auth | Roles | Request Body | Description |
|---|---|---|---|---|---|
| `GET` | `/categories` | No | Public | None | Get all categories. |
| `GET` | `/categories/:id` | No | Public | Category ID | Get category by ID. |
| `POST` | `/categories` | Yes | Admin | `CreateCategoryPayload` | Create a category. |
| `PATCH` | `/categories/:id` | Yes | Admin | `UpdateCategoryPayload` | Update a category. |
| `DELETE` | `/categories/:id` | Yes | Admin | Category ID | Delete a category. |

### Category Model

```ts
interface ICategory {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}
```

### CreateCategoryPayload

```ts
interface CreateCategoryPayload {
  name: string;
  slug: string;
}
```

### UpdateCategoryPayload

```ts
interface UpdateCategoryPayload {
  name?: string;
  slug?: string;
}
```

## Orders

Base path:

```text
/orders
```

| Method | Path | Auth | Roles | Query / Body | Description |
|---|---|---|---|---|---|
| `POST` | `/orders` | Yes | User, Admin | `CreateOrderPayload` | Create a new order and decrease product stock. |
| `GET` | `/orders/my-orders` | Yes | User | None | Get orders for the currently logged-in user. |
| `GET` | `/orders/my-orders/count` | Yes | User | None | Get current user's order count. |
| `GET` | `/orders` | Yes | Admin | `search`, `sort`, `page`, `limit` | Get all orders. |
| `GET` | `/orders/customer/:customerId` | Yes | Admin | Customer ID | Get orders by customer ID. |
| `GET` | `/orders/count` | Yes | Admin | None | Count all orders. |
| `GET` | `/orders/count/:customerId` | Yes | Admin | Customer ID | Count orders by customer ID. |
| `PATCH` | `/orders/:id` | Yes | Admin | `UpdateOrderPayload` | Update an order. |
| `DELETE` | `/orders/:id` | Yes | Admin | Order ID | Delete an order. |

### Order Model

```ts
type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

type PaymentMethod = 'CASH' | 'CARD' | 'ONLINE';

interface OrderItem {
  _id: string;
  product: IProduct | string;
  productTitle: string;
  productBrand: string;
  selectedSize: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  status: OrderStatus;
}

interface IOrder {
  _id: string;
  customer: IUser | string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  shippingAddress: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  createdAt: string;
  updatedAt: string;
}
```

### CreateOrderPayload

```ts
interface CreateOrderPayload {
  customer: string;
  orderItems: {
    productId: string;
    quantity: number;
    selectedSize?: string;
    size?: string;
    status?: OrderStatus;
  }[];
  paymentMethod: 'CASH' | 'CARD' | 'ONLINE';
  shippingAddress: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}
```

### UpdateOrderPayload

```ts
interface UpdateOrderPayload {
  status?: OrderStatus;
  shippingAddress?: string;
}
```

### OrderQueryParams

```ts
interface OrderQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
```

## Users

Base path:

```text
/users
```

| Method | Path | Auth | Roles | Query / Body | Description |
|---|---|---|---|---|---|
| `GET` | `/users/info` | Yes | User, Admin | None | Get the logged-in user's profile. |
| `GET` | `/users` | Yes | Admin | `search`, `sort`, `page`, `limit` | Get all users. |
| `GET` | `/users/:id` | Yes | Admin | User ID | Get user by ID. |
| `DELETE` | `/users/:id` | Yes | Admin | User ID | Delete user by ID. |

### User Model

```ts
interface IUser {
  _id: string;
  username: string;
  email: string;
  name: string;
  phone: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### UserQueryParams

```ts
interface UserQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
```

## Payments

Payment base path:

```text
/api/payments
```

| Method | Path | Auth | Request / Params | Description |
|---|---|---|---|---|
| `POST` | `/api/payments/create-checkout-session` | No | Checkout payload | Create a Stripe Checkout session and return its URL. |
| `GET` | `/api/payments/verify-session/:sessionId` | No | Stripe session ID | Verify Stripe session payment status and create the order. |

### Create Checkout Session Payload

The payment controller accepts the same main order data used by order creation:

```ts
interface CreateCheckoutSessionPayload {
  customer: string;
  orderItems: {
    productId: string;
    quantity: number;
    selectedSize?: string;
    size?: string;
  }[];
  paymentMethod: 'CASH' | 'CARD' | 'ONLINE';
  shippingAddress: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}
```

### Payment Flow

1. Frontend sends checkout payload to `/api/payments/create-checkout-session`.
2. Backend validates products and stock.
3. Backend creates a Stripe Checkout session.
4. Stripe redirects the user to the configured success or cancel URL.
5. Frontend calls `/api/payments/verify-session/:sessionId` after successful payment.
6. Backend verifies the payment, creates the order, and decreases product stock.

## Usage Examples

### Start Backend

```bash
cd backend
npm install
npm run dev
```

### Start Frontend

```bash
cd frontend
npm install
npm start
```

### Build Frontend

```bash
cd frontend
npm run build
```

### Run Frontend Unit Tests

```bash
cd frontend
npm test
```

### Register a User

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo",
    "email": "demo@example.com",
    "password": "password123",
    "name": "Demo User",
    "phone": "01000000000"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "password123"
  }'
```

### Get Products

```bash
curl "http://localhost:3000/products?page=1&limit=10"
```

### Get Product by ID

```bash
curl "http://localhost:3000/products/PRODUCT_ID"
```

### Create an Order

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: JWT_TOKEN_HERE" \
  -d '{
    "customer": "CUSTOMER_ID",
    "orderItems": [
      {
        "productId": "PRODUCT_ID",
        "quantity": 1,
        "selectedSize": "M"
      }
    ],
    "paymentMethod": "CASH",
    "shippingAddress": "SHIPPING_ADDRESS",
    "customerName": "Demo User",
    "customerEmail": "demo@example.com",
    "customerPhone": "01000000000"
  }'
```

### Get Current User Profile

```bash
curl http://localhost:3000/users/info \
  -H "Authorization: JWT_TOKEN_HERE"
```

### Get Current User Orders

```bash
curl http://localhost:3000/orders/my-orders \
  -H "Authorization: JWT_TOKEN_HERE"
```

### Get Admin Users

```bash
curl "http://localhost:3000/users?page=1&limit=10" \
  -H "Authorization: ADMIN_JWT_TOKEN_HERE"
```

### Get Admin Orders

```bash
curl "http://localhost:3000/orders?page=1&limit=10&sort=-createdAt" \
  -H "Authorization: ADMIN_JWT_TOKEN_HERE"
```

### Create Stripe Checkout Session

```bash
curl -X POST http://localhost:3000/api/payments/create-checkout-session \
  -H "Content-Type: application/json" \
  -d '{
    "customer": "CUSTOMER_ID",
    "orderItems": [
      {
        "productId": "PRODUCT_ID",
        "quantity": 1,
        "selectedSize": "M"
      }
    ],
    "paymentMethod": "ONLINE",
    "shippingAddress": "SHIPPING_ADDRESS",
    "customerName": "Demo User",
    "customerEmail": "demo@example.com",
    "customerPhone": "01000000000"
  }'
```

## UI Screens and Flows

### Public Storefront Flow

1. User opens `/`.
2. User can browse products from `/products`.
3. User can browse sale products from `/sales`.
4. User can open product details from `/products/:id`.
5. User can select product options and add items to cart.
6. User must be logged in to access `/cart` or `/checkout`.

### Authentication Flow

Routes:

```text
/login
/register
```

The same `AuthPage` component is used for both login and registration routes.

Auth data is stored in browser `localStorage` using:

```text
auth_token
auth_user
```

### Checkout Flow

Protected routes:

```text
/cart
/checkout
```

The checkout page requires authentication through `authGuard`.

Payment integration uses:

```text
POST http://localhost:3000/api/payments/create-checkout-session
GET  http://localhost:3000/api/payments/verify-session/:sessionId
```

### Confirmation Flow

Route:

```text
/confirmation
```

The confirmation page is lazy-loaded through Angular route-level `loadComponent`.

### Profile Flow

Protected route:

```text
/profile
```

The profile page loads the current user from `AuthService` and retrieves the user's orders through `OrderService.getMyOrders(token)`.

### Admin Flow

Protected route:

```text
/admin
```

Admin access requires:

- User must be logged in.
- User role must equal `ADMIN`.

Admin child routes:

```text
/admin
/admin/products
/admin/users
/admin/orders
/admin/logout
```

The admin dashboard includes summary cards and tables for users, products, orders, and revenue-style totals derived from loaded order data.

## Notes for Developers

- The backend uses ES modules, so use `import` / `export` syntax.
- The backend reads the JWT directly from the `Authorization` header. If you want to use the common `Bearer <token>` format, update `middleware/auth.js` accordingly.
- The backend currently exposes error stack traces in API responses. Hide stack traces before production deployment.
- Keep `.env` out of GitHub.
- The frontend payment service currently uses an absolute backend URL for payments. For consistency, you may move payment requests behind the Angular proxy as well.
- Ensure `CLIENT_URL` in the backend matches the Angular frontend URL, usually `http://localhost:4200` during development.
- Ensure the backend is running before using frontend features that call the API.

## Screenshots

### Home

TODO: Add screenshot at `docs/screens/home.png`

![Home](docs/screens/home.png)

### Products

TODO: Add screenshot at `docs/screens/products.png`

![Products](docs/screens/products.png)

### Sales

TODO: Add screenshot at `docs/screens/sales.png`

![Sales](docs/screens/sales.png)

### Product Details

TODO: Add screenshot at `docs/screens/product-details.png`

![Product Details](docs/screens/product-details.png)

### Login

TODO: Add screenshot at `docs/screens/login.png`

![Login](docs/screens/login.png)

### Register

TODO: Add screenshot at `docs/screens/register.png`

![Register](docs/screens/register.png)

### Checkout

TODO: Add screenshot at `docs/screens/checkout.png`

![Checkout](docs/screens/checkout.png)

### Confirmation

TODO: Add screenshot at `docs/screens/confirmation.png`

![Confirmation](docs/screens/confirmation.png)

### Profile

TODO: Add screenshot at `docs/screens/profile.png`

![Profile](docs/screens/profile.png)

### Admin Dashboard

TODO: Add screenshot at `docs/screens/admin-dashboard.png`

![Admin Dashboard](docs/screens/admin-dashboard.png)

### Admin Products

TODO: Add screenshot at `docs/screens/admin-products.png`

![Admin Products](docs/screens/admin-products.png)

### Admin Users

TODO: Add screenshot at `docs/screens/admin-users.png`

![Admin Users](docs/screens/admin-users.png)

### Admin Orders

TODO: Add screenshot at `docs/screens/admin-orders.png`

![Admin Orders](docs/screens/admin-orders.png)
