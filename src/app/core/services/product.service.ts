import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IProduct, CreateProductPayload, UpdateProductPayload, ProductQueryParams } from '../models/product.types';

// ─────────────────────────────────────────────────────────────────────────────
// Product Service
//
//  Route             Method   Token required?   Role
//  /products/        GET      NO                Public  (paginated)
//  /products/:id     GET      NO                Public
//  /products/        POST     YES               ADMIN
//  /products/:id     PATCH    YES               ADMIN
//  /products/:id     DELETE   YES               ADMIN
// ─────────────────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/products';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  /**
   * Get all products with optional search, sort and pagination.
   * PUBLIC — no token required.
   *
   * @param query  { search?, sort?, page?, limit? }
   *
   * Usage examples:
   *   // Basic paginated list
   *   this.productService.getAll({ page: 1, limit: 10 }).subscribe(...)
   *
   *   // Search + sort
   *   this.productService.getAll({ search: 'shirt', sort: '-price' }).subscribe(...)
   *
   * sort values:
   *   'price'   → price ascending
   *   '-price'  → price descending
   *   '-createdAt' → newest first
   */
  getAll(query: ProductQueryParams = {}): Observable<PaginatedResponse<IProduct>> {
    let params = new HttpParams();
    if (query.search) params = params.set('search', query.search);
    if (query.sort)   params = params.set('sort',   query.sort);
    if (query.page  != null) params = params.set('page',  String(query.page));
    if (query.limit != null) params = params.set('limit', String(query.limit));

    return this.http.get<PaginatedResponse<IProduct>>(this.baseUrl, { params });
  }

  /**
   * Get a single product by ID (category is populated).
   * PUBLIC — no token required.
   *
   * @param id  Product MongoDB ObjectId
   */
  getById(id: string): Observable<ApiResponse<IProduct>> {
    return this.http.get<ApiResponse<IProduct>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Create a new product.
   * REQUIRES ADMIN token.
   *
   * @param token    Admin JWT
   * @param payload  { title, brand, description, price, category (ObjectId), stock?, variants?, color?, isActive? }
   *
   * Usage example:
   *   this.productService.create(adminToken, {
   *     title: 'Classic T-Shirt',
   *     brand: 'MyBrand',
   *     description: 'A comfortable cotton shirt',
   *     price: 99,
   *     category: '69e0c41bfeb1541ec4514db0',  // real category _id
   *     variants: [
   *       { size: 'S', stock: 10 },
   *       { size: 'M', stock: 20 },
   *     ],
   *   }).subscribe(res => console.log(res.data));
   */
  create(token: string, payload: CreateProductPayload): Observable<ApiResponse<IProduct>> {
    return this.http.post<ApiResponse<IProduct>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Partially update a product.
   * REQUIRES ADMIN token.
   *
   * @param token    Admin JWT
   * @param id       Product MongoDB ObjectId
   * @param payload  Any subset of CreateProductPayload fields
   *
   * Usage example:
   *   this.productService.update(adminToken, productId, { price: 149 }).subscribe(...)
   */
  update(token: string, id: string, payload: UpdateProductPayload): Observable<ApiResponse<IProduct>> {
    return this.http.patch<ApiResponse<IProduct>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Delete a product by ID.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param id     Product MongoDB ObjectId
   */
  delete(token: string, id: string): Observable<ApiResponse<{ message: string }>> {
    return this.http.delete<ApiResponse<{ message: string }>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
