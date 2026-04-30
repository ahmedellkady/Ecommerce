import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE_URL = 'http://localhost:3000';

const ADMIN_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZjI3ZWU1MjgzMzJmMGE5NTM2ZmRkYyIsImVtYWlsIjoibmV3dXNlcjkxMkBnbWFpbC5jb20iLCJyb2xlIjoiQURNSU4iLCJpYXQiOjE3Nzc0OTk4NzcsImV4cCI6MTc3Nzc1OTA3N30.fRdbla62WJa5Xr1BR3k5pnR1ECPwhqT3UFcUpYgNJa4';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: ADMIN_TOKEN });
  }

  // All users required admin token
  getAllUsers(): Observable<any> {
    return this.http.get(`${BASE_URL}/users/`, {
      headers: this.authHeaders(),
    });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${BASE_URL}/users/${id}`, {
      headers: this.authHeaders(),
    });
  }

  // get products is public, no token required rest of the product endpoints require admin token
  getAllProducts(): Observable<any> {
    return this.http.get(`${BASE_URL}/products/`);
  }

  createProduct(body: object): Observable<any> {
    return this.http.post(`${BASE_URL}/products/`, body, {
      headers: this.authHeaders(),
    });
  }

  updateProduct(id: string, body: object): Observable<any> {
    return this.http.patch(`${BASE_URL}/products/${id}`, body, {
      headers: this.authHeaders(),
    });
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${BASE_URL}/products/${id}`, {
      headers: this.authHeaders(),
    });
  }

  // All orders required admin token

  getAllOrders(): Observable<any> {
    return this.http.get(`${BASE_URL}/orders/`, {
      headers: this.authHeaders(),
    });
  }

  updateOrder(id: string, body: object): Observable<any> {
    return this.http.patch(`${BASE_URL}/orders/${id}`, body, {
      headers: this.authHeaders(),
    });
  }

  // All categories required admin token except get all categories
  getAllCategories(): Observable<any> {
    return this.http.get(`${BASE_URL}/categories/`);
  }

  createCategory(body: object): Observable<any> {
    return this.http.post(`${BASE_URL}/categories/`, body, {
      headers: this.authHeaders(),
    });
  }

  updateCategory(id: string, body: object): Observable<any> {
    return this.http.patch(`${BASE_URL}/categories/${id}`, body, {
      headers: this.authHeaders(),
    });
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${BASE_URL}/categories/${id}`, {
      headers: this.authHeaders(),
    });
  }
}
