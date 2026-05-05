import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { ApiResponse } from '../models/shared.types';
import { AuthData, AuthUser, LoginPayload, RegisterPayload, UserRole } from '../models/auth.types';

// ─────────────────────────────────────────────────────────────────────────────
// Auth Service
//
//  Route          Method   Token required?
//  /auth/register  POST    NO  — public endpoint
//  /auth/login     POST    NO  — public endpoint
// ─────────────────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/auth';
  
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  /**
   * Register a new user account.
   * PUBLIC — no Authorization header needed.
   *
   * @param payload { username, email, password, name?, phone?, role? }
   * @returns ApiResponse containing { user, token }
   */
  register(payload: RegisterPayload): Observable<ApiResponse<AuthData>> {
    return this.http.post<ApiResponse<AuthData>>(
      `${this.baseUrl}/register`,
      payload
    ).pipe(
      tap((response) => {
        if (response.success && response.data?.token && response.data?.user) {
          this.saveAuthData(response.data.token, response.data.user);
        }
      })
    );
  }

  /**
   * Login with email or username + password.
   * PUBLIC — no Authorization header needed.
   *
   * Backend accepts either { email, password } or { username, password }.
   *
   * @param payload { email?, username?, password }
   * @returns ApiResponse containing { user, token }
   */
  login(payload: LoginPayload): Observable<ApiResponse<AuthData>> {
    return this.http.post<ApiResponse<AuthData>>(
      `${this.baseUrl}/login`,
      payload
    ).pipe(
      tap((response) => {
        if (response.success && response.data?.token && response.data?.user) {
          this.saveAuthData(response.data.token, response.data.user);
        }
      })
    );
  }

  private saveAuthData(token: string, user: AuthUser): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUser(): AuthUser | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) as AuthUser : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
