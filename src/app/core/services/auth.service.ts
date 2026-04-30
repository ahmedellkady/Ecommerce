import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/shared.types';
import { AuthData, LoginPayload, RegisterPayload } from '../models/auth.types';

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
  private readonly baseUrl = '/api/auth';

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
    );
  }
}
