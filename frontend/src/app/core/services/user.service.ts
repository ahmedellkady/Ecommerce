import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../models/shared.types';
import { IUser, UserQueryParams } from '../models/user.types';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/users';

  private authHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: token });
  }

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

  getMyInfo(token: string): Observable<ApiResponse<IUser>> {
    return this.http.get<ApiResponse<IUser>>(`${this.baseUrl}/info`, {
      headers: this.authHeaders(token),
    });
  }

  getById(token: string, id: string): Observable<ApiResponse<IUser>> {
    return this.http.get<ApiResponse<IUser>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }

  delete(token: string, id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`, {
      headers: this.authHeaders(token),
    });
  }
}
