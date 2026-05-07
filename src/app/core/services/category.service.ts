import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { ICategory, CreateCategoryPayload, UpdateCategoryPayload } from '../models/category.types';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/categories';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

  getAll(): Observable<ApiResponse<ICategory[]>> {
    return this.http.get<ApiResponse<ICategory[]>>(this.baseUrl);
  }

  getById(id: string): Observable<ApiResponse<ICategory>> {
    return this.http.get<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`);
  }

  create(token: string, payload: CreateCategoryPayload): Observable<ApiResponse<ICategory>> {
    return this.http.post<ApiResponse<ICategory>>(this.baseUrl, payload, {
      headers: this.authHeaders(token),
    });
  }

  update(token: string, id: string, payload: UpdateCategoryPayload): Observable<ApiResponse<ICategory>> {
    return this.http.patch<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`, payload, {
      headers: this.authHeaders(token),
    });
  }

  delete(token: string, id: string): Observable<ApiResponse<ICategory>> {
    return this.http.delete<ApiResponse<ICategory>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
