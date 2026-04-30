import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IOrder, CreateOrderPayload, UpdateOrderPayload, OrderQueryParams } from '../models/order.types';

// ─────────────────────────────────────────────────────────────────────────────
// Order Service
//
//  Route                       Method   Token required?   Role
//  /orders/                    POST     YES               USER or ADMIN
//  /orders/                    GET      YES               ADMIN (paginated)
//  /orders/my-orders           GET      YES               USER  (own orders)
//  /orders/customer/:id        GET      YES               ADMIN
//  /orders/count               GET      YES               ADMIN
//  /orders/count/:customerId   GET      YES               ADMIN
//  /orders/my-orders/count     GET      YES               USER
//  /orders/:id                 PATCH    YES               ADMIN
//  /orders/:id                 DELETE   YES               ADMIN
// ─────────────────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/orders';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  // ═══════════════════════════════════════════════════════════
  //  SHARED — available to both USER and ADMIN
  // ═══════════════════════════════════════════════════════════

  /**
   * Place a new order.
   * REQUIRES USER or ADMIN token.
   *
   * @param token    USER or ADMIN JWT
   * @param payload  { orderItems, paymentMethod, shippingAddress, customerName?, customerEmail?, customerPhone? }
   *
   * Usage example:
   *   this.orderService.create(userToken, {
   *     orderItems: [{ product: 'PRODUCT_ID', quantity: 2, selectedSize: 'M' }],
   *     paymentMethod: 'CASH',
   *     shippingAddress: '123 Main St, Cairo',
   *     customerName: 'Ahmed Ali',
   *     customerEmail: 'ahmed@example.com',
   *     customerPhone: '01000000000',
   *   }).subscribe(res => console.log(res.data));
   */
  create(token: string, payload: CreateOrderPayload): Observable<ApiResponse<IOrder>> {
    return this.http.post<ApiResponse<IOrder>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  USER-ONLY endpoints
  // ═══════════════════════════════════════════════════════════

  /**
   * Get the logged-in user's own orders (sorted newest first).
   * REQUIRES USER token.
   *
   * @param token  USER JWT
   */
  getMyOrders(token: string): Observable<ApiResponse<IOrder[]>> {
    return this.http.get<ApiResponse<IOrder[]>>(`${this.baseUrl}/my-orders`, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Count the logged-in user's own orders.
   * REQUIRES USER token.
   *
   * @param token  USER JWT
   */
  countMyOrders(token: string): Observable<ApiResponse<{ count: number }>> {
    return this.http.get<ApiResponse<{ count: number }>>(`${this.baseUrl}/my-orders/count`, {
      headers: this.authHeaders(token),
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  ADMIN-ONLY endpoints
  // ═══════════════════════════════════════════════════════════

  /**
   * Get ALL orders with optional search, sort and pagination.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param query  { search?, sort?, page?, limit? }
   *
   * Usage example:
   *   this.orderService.getAll(adminToken, { page: 1, limit: 10, sort: '-createdAt' })
   *     .subscribe(res => {
   *       console.log(res.data);       // IOrder[]
   *       console.log(res.totalPages); // number
   *     });
   */
  getAll(token: string, query: OrderQueryParams = {}): Observable<PaginatedResponse<IOrder>> {
    let params = new HttpParams();
    if (query.search) params = params.set('search', query.search);
    if (query.sort)   params = params.set('sort',   query.sort);
    if (query.page  != null) params = params.set('page',  String(query.page));
    if (query.limit != null) params = params.set('limit', String(query.limit));

    return this.http.get<PaginatedResponse<IOrder>>(this.baseUrl, {
      headers: this.authHeaders(token),
      params,
    });
  }

  /**
   * Get all orders belonging to a specific customer.
   * REQUIRES ADMIN token.
   *
   * @param token       Admin JWT
   * @param customerId  Customer MongoDB ObjectId
   */
  getByCustomerId(token: string, customerId: string): Observable<ApiResponse<IOrder[]>> {
    return this.http.get<ApiResponse<IOrder[]>>(`${this.baseUrl}/customer/${customerId}`, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Count total number of all orders in the system.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   */
  countAll(token: string): Observable<ApiResponse<{ count: number }>> {
    return this.http.get<ApiResponse<{ count: number }>>(`${this.baseUrl}/count`, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Count orders placed by a specific customer.
   * REQUIRES ADMIN token.
   *
   * @param token       Admin JWT
   * @param customerId  Customer MongoDB ObjectId
   */
  countByCustomer(token: string, customerId: string): Observable<ApiResponse<{ customerId: string; count: number }>> {
    return this.http.get<ApiResponse<{ customerId: string; count: number }>>(
      `${this.baseUrl}/count/${customerId}`,
      { headers: this.authHeaders(token) }
    );
  }

  /**
   * Update an order (e.g. change status to SHIPPED, DELIVERED, etc.).
   * REQUIRES ADMIN token.
   *
   * @param token    Admin JWT
   * @param id       Order MongoDB ObjectId
   * @param payload  { status?, shippingAddress? }
   *
   * Usage example:
   *   this.orderService.update(adminToken, orderId, { status: 'SHIPPED' }).subscribe(...)
   */
  update(token: string, id: string, payload: UpdateOrderPayload): Observable<ApiResponse<IOrder>> {
    return this.http.patch<ApiResponse<IOrder>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Delete an order by ID.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param id     Order MongoDB ObjectId
   */
  delete(token: string, id: string): Observable<ApiResponse<IOrder>> {
    return this.http.delete<ApiResponse<IOrder>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
