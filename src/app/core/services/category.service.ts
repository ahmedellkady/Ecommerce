import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { ICategory, CreateCategoryPayload, UpdateCategoryPayload } from '../models/category.types';

// ─────────────────────────────────────────────────────────────────────────────
// Category Service
//
//  Route               Method   Token required?   Role
//  /categories/        GET      NO                Public
//  /categories/:id     GET      NO                Public
//  /categories/        POST     YES               ADMIN
//  /categories/:id     PATCH    YES               ADMIN
//  /categories/:id     DELETE   YES               ADMIN
//
// NOTE: POST body MUST include both `name` AND `slug`.
//       The slug is a required unique field in the Category schema.
//       Example: { name: "Men's Clothing", slug: "mens-clothing" }
// ─────────────────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/categories';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  /**
   * Get all categories.
   * PUBLIC — no token required.
   */
  getAll(): Observable<ApiResponse<ICategory[]>> {
    return this.http.get<ApiResponse<ICategory[]>>(this.baseUrl);
  }

  /**
   * Get a single category by ID.
   * PUBLIC — no token required.
   *
   * @param id  Category MongoDB ObjectId
   */
  getById(id: string): Observable<ApiResponse<ICategory>> {
    return this.http.get<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Create a new category.
   * REQUIRES ADMIN token.
   *
   * IMPORTANT: `slug` is required by the backend schema.
   * @param token    Admin JWT
   * @param payload  { name: string, slug: string }
   *
   * Usage example:
   *   this.categoryService.create(adminToken, {
   *     name: "Men's Clothing",
   *     slug: "mens-clothing"
   *   }).subscribe(res => console.log(res.data));
   */
  create(token: string, payload: CreateCategoryPayload): Observable<ApiResponse<ICategory>> {
    return this.http.post<ApiResponse<ICategory>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Update a category.
   * REQUIRES ADMIN token.
   *
   * @param token    Admin JWT
   * @param id       Category MongoDB ObjectId
   * @param payload  { name?, slug? }
   */
  update(token: string, id: string, payload: UpdateCategoryPayload): Observable<ApiResponse<ICategory>> {
    return this.http.patch<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Delete a category.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param id     Category MongoDB ObjectId
   */
  delete(token: string, id: string): Observable<ApiResponse<ICategory>> {
    return this.http.delete<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
