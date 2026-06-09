import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IOrder, CreateOrderPayload, UpdateOrderPayload, OrderQueryParams } from '../models/order.types';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/orders';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  create(token: string, payload: CreateOrderPayload): Observable<ApiResponse<IOrder>> {
    return this.http.post<ApiResponse<IOrder>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  getMyOrders(token: string): Observable<ApiResponse<IOrder[]>> {
    return this.http.get<ApiResponse<IOrder[]>>(`${this.baseUrl}/my-orders`, {
      headers: this.authHeaders(token),
    });
  }

  countMyOrders(token: string): Observable<ApiResponse<{ count: number }>> {
    return this.http.get<ApiResponse<{ count: number }>>(`${this.baseUrl}/my-orders/count`, {
      headers: this.authHeaders(token),
    });
  }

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

  getByCustomerId(token: string, customerId: string): Observable<ApiResponse<IOrder[]>> {
    return this.http.get<ApiResponse<IOrder[]>>(`${this.baseUrl}/customer/${customerId}`, {
      headers: this.authHeaders(token),
    });
  }

  countAll(token: string): Observable<ApiResponse<{ count: number }>> {
    return this.http.get<ApiResponse<{ count: number }>>(`${this.baseUrl}/count`, {
      headers: this.authHeaders(token),
    });
  }

  countByCustomer(token: string, customerId: string): Observable<ApiResponse<{ customerId: string; count: number }>> {
    return this.http.get<ApiResponse<{ customerId: string; count: number }>>(
      `${this.baseUrl}/count/${customerId}`,
      { headers: this.authHeaders(token) }
    );
  }

  update(token: string, id: string, payload: UpdateOrderPayload): Observable<ApiResponse<IOrder>> {
    return this.http.patch<ApiResponse<IOrder>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  delete(token: string, id: string): Observable<ApiResponse<IOrder>> {
    return this.http.delete<ApiResponse<IOrder>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
