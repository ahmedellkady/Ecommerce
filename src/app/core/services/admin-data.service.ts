import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';
import { IOrder, OrderStatus } from '../models/order.types';
import { CreateProductPayload, IProduct, ProductVariant } from '../models/product.types';
import { IUser } from '../models/user.types';

export interface AdminSummary {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
}

@Injectable({ providedIn: 'root' })
export class AdminDataService {
  private readonly usersSubject = new BehaviorSubject<IUser[]>(seedUsers);
  private readonly productsSubject = new BehaviorSubject<IProduct[]>(seedProducts);
  private readonly ordersSubject = new BehaviorSubject<IOrder[]>(seedOrders);

  readonly users$ = this.usersSubject.asObservable();
  readonly products$ = this.productsSubject.asObservable();
  readonly orders$ = this.ordersSubject.asObservable();

  readonly summary$ = combineLatest([this.users$, this.products$, this.orders$]).pipe(
    map(([users, products, orders]) => ({
      totalUsers: users.length,
      totalProducts: products.length,
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0)
    }))
  );

  getUsers(limit?: number) {
    return this.users$.pipe(map((users) => (limit ? users.slice(0, limit) : users)));
  }

  getProducts(limit?: number) {
    return this.products$.pipe(map((products) => (limit ? products.slice(0, limit) : products)));
  }

  getOrders(limit?: number) {
    return this.orders$.pipe(map((orders) => (limit ? orders.slice(0, limit) : orders)));
  }

  getRecentOrders(limit = 5) {
    return this.orders$.pipe(map((orders) => this.sortByDateDesc(orders).slice(0, limit)));
  }

  getNewUsers(limit = 5) {
    return this.users$.pipe(map((users) => this.sortByDateDesc(users).slice(0, limit)));
  }

  updateOrderStatus(orderId: string, status: OrderStatus) {
    const orders = this.ordersSubject.value;
    const updated = orders.map((order) =>
      order._id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
    );
    this.ordersSubject.next(updated);
  }

  addProduct(payload: CreateProductPayload) {
    const now = new Date().toISOString();
    const productId = this.makeId('p');
    const variants = (payload.variants ?? []).map((variant, index) => ({
      _id: `${productId}-${variant.size.toLowerCase()}-${index + 1}`,
      size: variant.size,
      stock: variant.stock
    }));

    const stockFromVariants = variants.reduce((sum, variant) => sum + variant.stock, 0);
    const product: IProduct = {
      _id: productId,
      title: payload.title,
      brand: payload.brand,
      description: payload.description,
      price: payload.price,
      rating: 0,
      stock: payload.stock ?? stockFromVariants,
      category: payload.category,
      color: payload.color ?? null,
      variants: variants as ProductVariant[],
      isActive: payload.isActive ?? true,
      createdAt: now,
      updatedAt: now
    };

    this.productsSubject.next([product, ...this.productsSubject.value]);
  }

  private sortByDateDesc<T extends { createdAt: string }>(items: T[]) {
    return [...items].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  private makeId(prefix: string) {
    return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
  }
}

const seedUsers: IUser[] = [
  {
    _id: '44',
    username: 'kady',
    email: 'ahmedkhaled1200@yahoo.com',
    name: 'kady',
    phone: '01234567890',
    role: 'ADMIN',
    isActive: true,
    createdAt: '2024-12-18T09:15:00Z',
    updatedAt: '2025-01-23T11:20:00Z'
  },
  {
    _id: '42',
    username: 'test',
    email: 'ahmedkhaled1200@outlook.com',
    name: 'test',
    phone: '01154768255',
    role: 'USER',
    isActive: true,
    createdAt: '2024-12-22T12:40:00Z',
    updatedAt: '2025-01-20T08:30:00Z'
  },
  {
    _id: '41',
    username: 'ahmedelkady',
    email: 'ahmedkhaled1200@test.com',
    name: 'ahmedelkady',
    phone: '01154768255',
    role: 'USER',
    isActive: true,
    createdAt: '2024-12-27T15:10:00Z',
    updatedAt: '2025-01-22T10:10:00Z'
  },
  {
    _id: '38',
    username: 'mousa',
    email: 'mousa@gmail.com',
    name: 'mousa',
    phone: '01154768211',
    role: 'USER',
    isActive: true,
    createdAt: '2024-12-28T09:00:00Z',
    updatedAt: '2025-01-19T15:40:00Z'
  },
  {
    _id: '35',
    username: 'ahmedelkady2',
    email: 'ahmedkhaled1200@gmail.com',
    name: 'ahmedelkady',
    phone: '0115476825',
    role: 'USER',
    isActive: true,
    createdAt: '2024-12-30T18:30:00Z',
    updatedAt: '2025-01-18T13:15:00Z'
  },
  {
    _id: '28',
    username: 'user',
    email: 'user@gmail.com',
    name: 'user',
    phone: '01154768251',
    role: 'USER',
    isActive: true,
    createdAt: '2025-01-02T11:20:00Z',
    updatedAt: '2025-01-21T07:45:00Z'
  },
  {
    _id: '27',
    username: 'saed',
    email: 'saed@gmail.com',
    name: 'saed',
    phone: '01154768251',
    role: 'USER',
    isActive: true,
    createdAt: '2025-01-03T10:00:00Z',
    updatedAt: '2025-01-21T09:30:00Z'
  }
];

const seedProducts: IProduct[] = [
  {
    _id: 'p-001',
    title: 'Classic Polo Shirt',
    brand: 'American Eagle',
    description: 'The Classic Polo Shirt blends timeless style with soft cotton comfort.',
    price: 360,
    rating: 4.8,
    stock: 120,
    category: 'cat-shirts',
    color: null,
    variants: [
      { _id: 'p-001-s', size: 'S', stock: 40 },
      { _id: 'p-001-m', size: 'M', stock: 45 },
      { _id: 'p-001-l', size: 'L', stock: 35 }
    ],
    isActive: true,
    createdAt: '2024-11-10T12:00:00Z',
    updatedAt: '2025-01-12T12:00:00Z'
  },
  {
    _id: 'p-002',
    title: 'Adidas Cotton Tee',
    brand: 'Adidas',
    description: 'A breathable cotton tee designed for daily comfort and sport styling.',
    price: 800,
    rating: 4.6,
    stock: 85,
    category: 'cat-tops',
    color: 'color-black',
    variants: [
      { _id: 'p-002-s', size: 'S', stock: 25 },
      { _id: 'p-002-m', size: 'M', stock: 30 },
      { _id: 'p-002-l', size: 'L', stock: 30 }
    ],
    isActive: true,
    createdAt: '2024-11-18T08:30:00Z',
    updatedAt: '2025-01-10T14:00:00Z'
  },
  {
    _id: 'p-003',
    title: 'Urban Tee',
    brand: 'Pull&Bear',
    description: 'Street-ready graphic tee with a relaxed fit and soft jersey.',
    price: 500,
    rating: 4.1,
    stock: 92,
    category: 'cat-tops',
    color: 'color-graphite',
    variants: [
      { _id: 'p-003-m', size: 'M', stock: 40 },
      { _id: 'p-003-l', size: 'L', stock: 52 }
    ],
    isActive: true,
    createdAt: '2024-11-28T11:15:00Z',
    updatedAt: '2025-01-15T09:00:00Z'
  },
  {
    _id: 'p-004',
    title: 'Street Hoodie',
    brand: 'Bershka',
    description: 'Heavyweight hoodie with brushed fleece and a clean silhouette.',
    price: 400,
    rating: 4,
    stock: 64,
    category: 'cat-hoodies',
    color: 'color-olive',
    variants: [
      { _id: 'p-004-m', size: 'M', stock: 22 },
      { _id: 'p-004-l', size: 'L', stock: 42 }
    ],
    isActive: true,
    createdAt: '2024-12-02T17:00:00Z',
    updatedAt: '2025-01-11T10:30:00Z'
  },
  {
    _id: 'p-005',
    title: 'Premium Jeans',
    brand: 'Levis',
    description: 'Premium denim with stretch for everyday comfort and durability.',
    price: 1000,
    rating: 4.7,
    stock: 58,
    category: 'cat-denim',
    color: 'color-blue',
    variants: [
      { _id: 'p-005-32', size: '32', stock: 18 },
      { _id: 'p-005-34', size: '34', stock: 20 },
      { _id: 'p-005-36', size: '36', stock: 20 }
    ],
    isActive: true,
    createdAt: '2024-12-06T13:00:00Z',
    updatedAt: '2025-01-12T08:20:00Z'
  },
  {
    _id: 'p-006',
    title: 'Easy Shorts',
    brand: 'American Eagle',
    description: 'Lightweight shorts designed for warm weather and movement.',
    price: 480,
    rating: 4.2,
    stock: 76,
    category: 'cat-shorts',
    color: 'color-sand',
    variants: [
      { _id: 'p-006-s', size: 'S', stock: 20 },
      { _id: 'p-006-m', size: 'M', stock: 28 },
      { _id: 'p-006-l', size: 'L', stock: 28 }
    ],
    isActive: true,
    createdAt: '2024-12-12T09:40:00Z',
    updatedAt: '2025-01-09T16:00:00Z'
  },
  {
    _id: 'p-007',
    title: 'Training Sweatpants',
    brand: 'Nike',
    description: 'Flex sweatpants with a tapered leg and breathable mesh panels.',
    price: 575,
    rating: 4.4,
    stock: 90,
    category: 'cat-bottoms',
    color: 'color-grey',
    variants: [
      { _id: 'p-007-m', size: 'M', stock: 30 },
      { _id: 'p-007-l', size: 'L', stock: 30 },
      { _id: 'p-007-xl', size: 'XL', stock: 30 }
    ],
    isActive: true,
    createdAt: '2024-12-18T10:10:00Z',
    updatedAt: '2025-01-13T12:10:00Z'
  },
  {
    _id: 'p-008',
    title: 'Studio Sneakers',
    brand: 'US Polo Assn',
    description: 'Minimal sneakers with cushioned support for daily wear.',
    price: 656,
    rating: 4.3,
    stock: 70,
    category: 'cat-shoes',
    color: 'color-white',
    variants: [
      { _id: 'p-008-41', size: '41', stock: 20 },
      { _id: 'p-008-42', size: '42', stock: 25 },
      { _id: 'p-008-43', size: '43', stock: 25 }
    ],
    isActive: true,
    createdAt: '2024-12-20T11:50:00Z',
    updatedAt: '2025-01-14T11:30:00Z'
  }
];

const seedOrders: IOrder[] = [
  {
    _id: '32',
    customer: '28',
    items: [
      {
        _id: 'item-32-1',
        product: 'p-005',
        productTitle: 'Premium Jeans',
        productBrand: 'Levis',
        selectedSize: '34',
        quantity: 1,
        unitPrice: 1267.2,
        lineTotal: 1267.2,
        status: 'PROCESSING'
      }
    ],
    totalAmount: 1267.2,
    paymentMethod: 'CARD',
    status: 'PROCESSING',
    shippingAddress: 'madinaty',
    customerName: 'user',
    customerEmail: 'user@gmail.com',
    customerPhone: '01154768251',
    createdAt: '2024-05-05T10:30:00Z',
    updatedAt: '2024-05-05T12:00:00Z'
  },
  {
    _id: '34',
    customer: '28',
    items: [
      {
        _id: 'item-34-1',
        product: 'p-006',
        productTitle: 'Easy Shorts',
        productBrand: 'American Eagle',
        selectedSize: 'M',
        quantity: 1,
        unitPrice: 985.6,
        lineTotal: 985.6,
        status: 'PENDING'
      }
    ],
    totalAmount: 985.6,
    paymentMethod: 'CASH',
    status: 'PENDING',
    shippingAddress: 'Haram',
    customerName: 'user',
    customerEmail: 'user@gmail.com',
    customerPhone: '01154768251',
    createdAt: '2024-05-06T14:45:00Z',
    updatedAt: '2024-05-06T15:15:00Z'
  },
  {
    _id: '49',
    customer: '35',
    items: [
      {
        _id: 'item-49-1',
        product: 'p-002',
        productTitle: 'Adidas Cotton Tee',
        productBrand: 'Adidas',
        selectedSize: 'L',
        quantity: 1,
        unitPrice: 1953.6,
        lineTotal: 1953.6,
        status: 'PENDING'
      }
    ],
    totalAmount: 1953.6,
    paymentMethod: 'CARD',
    status: 'PENDING',
    shippingAddress: 'madinaty',
    customerName: 'ahmedelkady',
    customerEmail: 'ahmedkhaled1200@gmail.com',
    customerPhone: '0115476825',
    createdAt: '2024-05-06T17:10:00Z',
    updatedAt: '2024-05-06T17:40:00Z'
  },
  {
    _id: '50',
    customer: '44',
    items: [
      {
        _id: 'item-50-1',
        product: 'p-001',
        productTitle: 'Classic Polo Shirt',
        productBrand: 'American Eagle',
        selectedSize: 'M',
        quantity: 1,
        unitPrice: 2046,
        lineTotal: 2046,
        status: 'PENDING'
      }
    ],
    totalAmount: 2046,
    paymentMethod: 'CARD',
    status: 'PENDING',
    shippingAddress: 'test',
    customerName: 'kady',
    customerEmail: 'ahmedkhaled1200@yahoo.com',
    customerPhone: '01234567890',
    createdAt: '2025-01-21T09:00:00Z',
    updatedAt: '2025-01-21T09:30:00Z'
  },
  {
    _id: '51',
    customer: '44',
    items: [
      {
        _id: 'item-51-1',
        product: 'p-004',
        productTitle: 'Street Hoodie',
        productBrand: 'Bershka',
        selectedSize: 'L',
        quantity: 1,
        unitPrice: 440,
        lineTotal: 440,
        status: 'PENDING'
      }
    ],
    totalAmount: 440,
    paymentMethod: 'CASH',
    status: 'PENDING',
    shippingAddress: 'test',
    customerName: 'kady',
    customerEmail: 'ahmedkhaled1200@yahoo.com',
    customerPhone: '01234567890',
    createdAt: '2025-01-21T10:10:00Z',
    updatedAt: '2025-01-21T10:40:00Z'
  },
  {
    _id: '53',
    customer: '44',
    items: [
      {
        _id: 'item-53-1',
        product: 'p-007',
        productTitle: 'Training Sweatpants',
        productBrand: 'Nike',
        selectedSize: 'L',
        quantity: 1,
        unitPrice: 2046,
        lineTotal: 2046,
        status: 'PROCESSING'
      }
    ],
    totalAmount: 2046,
    paymentMethod: 'ONLINE',
    status: 'PROCESSING',
    shippingAddress: 'test',
    customerName: 'kady',
    customerEmail: 'ahmedkhaled1200@yahoo.com',
    customerPhone: '01234567890',
    createdAt: '2025-01-21T11:15:00Z',
    updatedAt: '2025-01-21T11:45:00Z'
  },
  {
    _id: '54',
    customer: '44',
    items: [
      {
        _id: 'item-54-1',
        product: 'p-008',
        productTitle: 'Studio Sneakers',
        productBrand: 'US Polo Assn',
        selectedSize: '42',
        quantity: 1,
        unitPrice: 2046,
        lineTotal: 2046,
        status: 'DELIVERED'
      }
    ],
    totalAmount: 2046,
    paymentMethod: 'CARD',
    status: 'DELIVERED',
    shippingAddress: 'test',
    customerName: 'kady',
    customerEmail: 'ahmedkhaled1200@yahoo.com',
    customerPhone: '01234567890',
    createdAt: '2025-01-21T12:10:00Z',
    updatedAt: '2025-01-21T13:10:00Z'
  }
];
