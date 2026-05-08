# ECommerce
## Project Video
https://drive.google.com/file/d/1Q7tPGrHqylyH6ieSCTxAcFhifHilgrfk/view?usp=sharing

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.7.

## Development server

To start a local development server, run:
# Prime Menswear E-Commerce

Angular storefront and admin dashboard for browsing menswear products, managing authentication, placing orders, and administering products, users, and orders.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture / Folder Structure](#architecture--folder-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Usage Examples](#usage-examples)
- [UI Screens and Flows](#ui-screens-and-flows)
- [Screenshots](#screenshots)

## Features

- Public storefront layout with home, products, product details, and not-found pages.
- Product browsing with product listing and product details pages.
- Product details image gallery with previous/next navigation, thumbnails, and dots.
- User authentication flow for login and registration.
- Authenticated checkout/cart route protection.
- User profile page with current user information and order history.
- Local cart storage using browser `localStorage`.
- Admin dashboard protected by authentication and role-based authorization.
- Admin dashboard sections for:
  - Dashboard overview
  - Products
  - Users
  - Orders
  - Logout
- API service layer for auth, products, categories, orders, users, and payments.
- Toast notifications configured with `ngx-toastr`.
- Font Awesome icon support.
- Angular standalone component structure.
- Angular proxy configuration for backend API requests.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend Framework | Angular `^21.2.0` |
| Language | TypeScript `~5.9.2` |
| Styling | CSS |
| Routing | Angular Router |
| HTTP Client | Angular `HttpClient` with `withFetch()` |
| Notifications | `ngx-toastr` |
| Icons | Font Awesome |
| Fonts | `@fontsource/dancing-script`, `@fontsource/playpen-sans` |
| Reactive Utilities | RxJS |
| Testing | Angular unit test builder + Vitest |
| Build Tooling | Angular CLI / `@angular/build` |
| Package Manager | npm `11.11.0` |

## Architecture / Folder Structure

```text
ziadkabeel-ecommerce/
├── README.md
├── angular.json
├── package.json
├── proxy.conf.js
├── proxy.conf.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.spec.json
├── .editorconfig
├── .prettierrc
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.config.ts
        ├── app.routes.ts
        ├── app.ts
        ├── core/
        │   ├── guards/
        │   │   ├── auth.guard.ts
        │   │   └── role.guard.ts
        │   ├── models/
        │   │   ├── auth.types.ts
        │   │   ├── category.types.ts
        │   │   ├── order.types.ts
        │   │   ├── product.types.ts
        │   │   ├── shared.types.ts
        │   │   └── user.types.ts
        │   └── services/
        │       ├── admin-session.service.ts
        │       ├── admin-token.ts
        │       ├── auth.service.ts
        │       ├── category.service.ts
        │       ├── order.service.ts
        │       ├── payment.service.ts
        │       ├── product.service.ts
        │       └── user.service.ts
        ├── pages/
        │   ├── adminpages/
        │   │   ├── admin-dashboard/
        │   │   ├── dashboard-home/
        │   │   ├── logout/
        │   │   ├── orders/
        │   │   ├── products/
        │   │   └── users/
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

### Key Directories

| Path | Purpose |
|---|---|
| `src/app/core/guards` | Route guards for login and admin role protection. |
| `src/app/core/models` | TypeScript interfaces and types for auth, products, categories, orders, users, and shared API responses. |
| `src/app/core/services` | API access services for backend resources. |
| `src/app/pages` | Route-level screens for storefront, auth, checkout, profile, admin, and error pages. |
| `src/app/shared` | Reusable UI components such as footer and product card. |
| `proxy.conf.js` | Angular dev-server proxy for forwarding API calls to the backend. |
| `src/styles.css` | Global styles, CSS variables, shared buttons, admin table styles, and status chips. |

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js: v24.14.1
- npm: repository specifies npm `11.11.0`.
- Angular CLI: project uses Angular CLI `21.2.7`.
- Backend API server: required for `/auth`, `/products`, `/users`, `/orders`, `/categories`, and payment requests.

### Install

```bash
npm install
```

### Configure

This frontend expects a backend API to be available during development.

The Angular dev server uses `proxy.conf.js`, which forwards the following frontend paths to:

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

Payment requests are currently configured separately in `payment.service.ts`:

```text
http://localhost:3000/api/payments
```

### Run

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

## Configuration

No `.env` or `.env.example` file is present in the uploaded repository snapshot.

### Frontend Configuration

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

## API Reference

The backend implementation is not included. The following endpoints are inferred from Angular services only.

### Response Shapes

#### Generic Single-Resource Response

```ts
interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
}
```

#### Generic Paginated Response

```ts
interface PaginatedResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T[];
  total: number;
  page: number | undefined;
  limit: number;
  totalPages: number;
}
```

## Authentication

Base path:

```text
/auth
```

| Method | Path | Auth | Request Body | Response |
|---|---|---|---|---|
| `POST` | `/auth/register` | No | `RegisterPayload` | `ApiResponse<AuthData>` |
| `POST` | `/auth/login` | No | `LoginPayload` | `ApiResponse<AuthData>` |

### RegisterPayload

```ts
interface RegisterPayload {
  username: string;
  email: string;
  password: string;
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

| Method | Path | Auth | Query / Body | Response |
|---|---|---|---|---|
| `GET` | `/products` | No | `search`, `sort`, `page`, `limit` | `PaginatedResponse<IProduct>` |
| `GET` | `/products/:id` | No | Product ID | `ApiResponse<IProduct>` |
| `POST` | `/products` | Yes | `CreateProductPayload` | `ApiResponse<IProduct>` |
| `PATCH` | `/products/:id` | Yes | `UpdateProductPayload` | `ApiResponse<IProduct>` |
| `DELETE` | `/products/:id` | Yes | Product ID | `ApiResponse<{ message: string }>` |

### IProduct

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
  price: number;
  images: string[];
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

| Method | Path | Auth | Request Body | Response |
|---|---|---|---|---|
| `GET` | `/categories` | No | None | `ApiResponse<ICategory[]>` |
| `GET` | `/categories/:id` | No | Category ID | `ApiResponse<ICategory>` |
| `POST` | `/categories` | Yes | `CreateCategoryPayload` | `ApiResponse<ICategory>` |
| `PATCH` | `/categories/:id` | Yes | `UpdateCategoryPayload` | `ApiResponse<ICategory>` |
| `DELETE` | `/categories/:id` | Yes | Category ID | `ApiResponse<ICategory>` |

### ICategory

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

| Method | Path | Auth | Query / Body | Response |
|---|---|---|---|---|
| `POST` | `/orders` | Yes | `CreateOrderPayload` | `ApiResponse<IOrder>` |
| `GET` | `/orders/my-orders` | Yes | None | `ApiResponse<IOrder[]>` |
| `GET` | `/orders/my-orders/count` | Yes | None | `ApiResponse<{ count: number }>` |
| `GET` | `/orders` | Yes | `search`, `sort`, `page`, `limit` | `PaginatedResponse<IOrder>` |
| `GET` | `/orders/customer/:customerId` | Yes | Customer ID | `ApiResponse<IOrder[]>` |
| `GET` | `/orders/count` | Yes | None | `ApiResponse<{ count: number }>` |
| `GET` | `/orders/count/:customerId` | Yes | Customer ID | `ApiResponse<{ customerId: string; count: number }>` |
| `PATCH` | `/orders/:id` | Yes | `UpdateOrderPayload` | `ApiResponse<IOrder>` |
| `DELETE` | `/orders/:id` | Yes | Order ID | `ApiResponse<IOrder>` |

### IOrder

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
  customer?: string;
  orderItems: {
    productId: string;
    quantity: number;
    selectedSize?: string;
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

| Method | Path | Auth | Query / Body | Response |
|---|---|---|---|---|
| `GET` | `/users` | Yes | `search`, `sort`, `page`, `limit` | `PaginatedResponse<IUser>` |
| `GET` | `/users/info` | Yes | None | `ApiResponse<IUser>` |
| `GET` | `/users/:id` | Yes | User ID | `ApiResponse<IUser>` |
| `DELETE` | `/users/:id` | Yes | User ID | `ApiResponse<null>` |

### IUser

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

Payment API base URL:

```text
http://localhost:3000/api/payments
```

| Method | Path | Request / Params |
|---|---|---|
| `POST` | `/api/payments/create-checkout-session`  | `payload: any`  |
| `GET` | `/api/payments/verify-session/:sessionId` | Session ID |

## Usage Examples

### Start the Frontend

```bash
npm install
npm start
```

### Build the Project

```bash
npm run build
```

### Run Unit Tests

```bash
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

### Create an Order

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: " \
  -d '{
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
  -H "Authorization: "
```

### Get Current User Orders

```bash
curl http://localhost:3000/orders/my-orders \
  -H "Authorization: "
```

### Get Admin Users

```bash
curl "http://localhost:3000/users?page=1&limit=10" \
  -H "Authorization: "
```

### Get Admin Orders

```bash
curl "http://localhost:3000/orders?page=1&limit=10&sort=-createdAt" \
  -H "Authorization: "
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

Payment integration is partially represented by `PaymentService`, which calls:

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

## Screenshots

### Home

TODO: Add screenshot at docs/screens/home.png

![Home](docs/screens/home.png)

### Products

TODO: Add screenshot at docs/screens/products.png

![Products](docs/screens/products.png)

### Sales

TODO: Add screenshot at docs/screens/sales.png

![Sales](docs/screens/sales.png)

### Product Details

TODO: Add screenshot at docs/screens/product-details.png

![Product Details](docs/screens/product-details.png)

### Login

TODO: Add screenshot at docs/screens/login.png

![Login](docs/screens/login.png)

### Register

TODO: Add screenshot at docs/screens/register.png

![Register](docs/screens/register.png)

### Checkout

TODO: Add screenshot at docs/screens/checkout.png

![Checkout](docs/screens/checkout.png)

### Confirmation

TODO: Add screenshot at docs/screens/confirmation.png

![Confirmation](docs/screens/confirmation.png)

### Profile

TODO: Add screenshot at docs/screens/profile.png

![Profile](docs/screens/profile.png)

### Admin Dashboard

TODO: Add screenshot at docs/screens/admin-dashboard.png

![Admin Dashboard](docs/screens/admin-dashboard.png)

### Admin Products

TODO: Add screenshot at docs/screens/admin-products.png

![Admin Products](docs/screens/admin-products.png)

### Admin Users

TODO: Add screenshot at docs/screens/admin-users.png

![Admin Users](docs/screens/admin-users.png)

### Admin Orders

TODO: Add screenshot at docs/screens/admin-orders.png

![Admin Orders](docs/screens/admin-orders.png)