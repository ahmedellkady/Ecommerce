import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IProduct, CreateProductPayload, UpdateProductPayload, ProductQueryParams } from '../models/product.types';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/products';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  getAll(query: ProductQueryParams = {}): Observable<PaginatedResponse<IProduct>> {
    let params = new HttpParams();
    if (query.search) params = params.set('search', query.search);
    if (query.sort)   params = params.set('sort',   query.sort);
    if (query.page  != null) params = params.set('page',  String(query.page));
    if (query.limit != null) params = params.set('limit', String(query.limit));

    return this.http.get<PaginatedResponse<IProduct>>(this.baseUrl, { params });
  }

  getById(id: string): Observable<ApiResponse<IProduct>> {
    return this.http.get<ApiResponse<IProduct>>(`${this.baseUrl}/${id}`);
  }

  create(token: string, payload: CreateProductPayload): Observable<ApiResponse<IProduct>> {
    return this.http.post<ApiResponse<IProduct>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  update(token: string, id: string, payload: UpdateProductPayload): Observable<ApiResponse<IProduct>> {
    return this.http.patch<ApiResponse<IProduct>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  delete(token: string, id: string): Observable<ApiResponse<{ message: string }>> {
    return this.http.delete<ApiResponse<{ message: string }>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
