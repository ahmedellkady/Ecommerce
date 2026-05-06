// ─────────────────────────────────────────────────────────────────────────────
// Order models — matches Order.js model + orderRoutes.js
//
// POST   /orders/                   requires USER or ADMIN token
// GET    /orders/                   requires ADMIN token  (paginated)
// GET    /orders/my-orders          requires USER token
// GET    /orders/customer/:id       requires ADMIN token
// GET    /orders/count              requires ADMIN token
// GET    /orders/count/:customerId  requires ADMIN token
// GET    /orders/my-orders/count    requires USER token
// PATCH  /orders/:id                requires ADMIN token
// DELETE /orders/:id                requires ADMIN token
// ─────────────────────────────────────────────────────────────────────────────

import { IProduct } from './product.types';
import { IUser }    from './user.types';

export type OrderStatus   = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
export type PaymentMethod = 'CASH' | 'CARD' | 'ONLINE';

/** Single line item inside an order */
export interface OrderItem {
  _id: string;
  product: IProduct | string;   // populated on GET
  productTitle: string;
  productBrand: string;
  selectedSize: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  status: OrderStatus;
}

/** Full order document returned by backend */
export interface IOrder {
  _id: string;
  customer: IUser | string;   // populated on GET /orders/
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

/** POST /orders/ body */
export interface CreateOrderPayload {
  /** Optional — if logged-in user is ADMIN placing on behalf of a customer */
  customer?: string;
  orderItems: {
    productId: string;       // product ObjectId
    quantity: number;
    selectedSize?: string;
  }[];
  paymentMethod: PaymentMethod;
  shippingAddress: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

/** PATCH /orders/:id — e.g. update status */
export interface UpdateOrderPayload {
  status?: OrderStatus;
  shippingAddress?: string;
}

/** Query params for GET /orders/ */
export interface OrderQueryParams {
  /** Search by productTitle inside items */
  search?: string;
  /** MongoDB sort, default is "-createdAt" */
  sort?: string;
  page?: number;
  limit?: number;
}
