import { IProduct } from './product.types';
import { IUser }    from './user.types';

export type OrderStatus   = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
export type PaymentMethod = 'CASH' | 'CARD' | 'ONLINE';

export interface OrderItem {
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

export interface IOrder {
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

export interface CreateOrderPayload {
  customer?: string;
  orderItems: {
    productId: string;
    quantity: number;
    selectedSize?: string;
  }[];
  paymentMethod: PaymentMethod;
  shippingAddress: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface UpdateOrderPayload {
  status?: OrderStatus;
  shippingAddress?: string;
}

export interface OrderQueryParams {
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}
