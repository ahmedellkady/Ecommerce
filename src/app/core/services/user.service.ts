import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IUser, UserQueryParams } from '../models/user.types';

// ─────────────────────────────────────────────────────────────────────────────
// User Service
//
//  Route             Method   Token required?     Role
//  /users/           GET      YES — ADMIN token   ADMIN
//  /users/info       GET      YES — any token     USER or ADMIN (own profile)
//  /users/:id        GET      YES — ADMIN token   ADMIN
//  /users/:id        DELETE   YES — ADMIN token   ADMIN
// ─────────────────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/users';

  /** Build Authorization header from a stored token */
  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  /**
   * Get all users with optional search, sort and pagination.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param query  { search?, sort?, page?, limit? }
   *
   * Usage example:
   *   this.userService.getAll(token, { page: 1, limit: 10 }).subscribe(res => {
   *     console.log(res.data);       // IUser[]
   *     console.log(res.totalPages); // number
   *   });
   */
  getAll(token: string, query: UserQueryParams = {}): Observable<PaginatedResponse<IUser>> {
    let params = new HttpParams();
    if (query.search) params = params.set('search', query.search);
    if (query.sort)   params = params.set('sort',   query.sort);
    if (query.page  != null) params = params.set('page',  String(query.page));
    if (query.limit != null) params = params.set('limit', String(query.limit));

    return this.http.get<PaginatedResponse<IUser>>(this.baseUrl, {
      headers: this.authHeaders(token),
      params,
    });
  }

  /**
   * Get the currently logged-in user's own profile.
   * REQUIRES any valid token (USER or ADMIN).
   *
   * @param token  Any valid JWT
   */
  getMyInfo(token: string): Observable<ApiResponse<IUser>> {
    return this.http.get<ApiResponse<IUser>>(`${this.baseUrl}/info`, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Get a single user by ID.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param id     User MongoDB ObjectId
   */
  getById(token: string, id: string): Observable<ApiResponse<IUser>> {
    return this.http.get<ApiResponse<IUser>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }

  /**
   * Delete a user by ID.
   * REQUIRES ADMIN token.
   *
   * @param token  Admin JWT
   * @param id     User MongoDB ObjectId
   */
  delete(token: string, id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
