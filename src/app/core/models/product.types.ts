// ─────────────────────────────────────────────────────────────────────────────
// Product models — matches Product.js model + ProductRoutes.js
//
// GET    /products/      no token required  (paginated, search, sort)
// GET    /products/:id   no token required
// POST   /products/      requires ADMIN token
// PATCH  /products/:id   requires ADMIN token
// DELETE /products/:id   requires ADMIN token
// ─────────────────────────────────────────────────────────────────────────────

import { ICategory } from './category.types';

/** Size variant of a product (sub-document in MongoDB) */
export interface ProductVariant {
  _id: string;
  size: string;
  stock: number;
}

/** Full product document as returned by the backend.
 *  `category` is populated (full object) on GET, but only an ID string on POST body. */
export interface IProduct {
  _id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  images: string[] ;
  rating: number;       // 0–5, managed by backend
  stock: number;
  category: ICategory | string;   // populated on GET, string ID on write
  color: string | null;           // ObjectId ref to Color collection
  variants: ProductVariant[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/** POST /products/ — required fields from Product.js schema */
export interface CreateProductPayload {
  title: string;
  brand: string;
  description: string;
  price: number;
  /** Overall stock (sum is auto-derived from variants on backend) */
  stock?: number;
  /** ObjectId of an existing Category document */
  category: string;
  /** ObjectId of a Color document (optional) */
  color?: string;
  variants?: Omit<ProductVariant, '_id'>[];
  isActive?: boolean;
}

/** PATCH /products/:id — every field optional */
export type UpdateProductPayload = Partial<CreateProductPayload>;

/** Query params for GET /products/ */
export interface ProductQueryParams {
  /** Full-text search across title, brand, description */
  search?: string;
  /** MongoDB sort string, e.g. "-price" or "title,-createdAt" */
  sort?: string;
  page?: number;
  limit?: number;
}
