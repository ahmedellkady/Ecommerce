import { Injectable } from '@angular/core';
import { defer, map, of, shareReplay, throwError, tap } from 'rxjs';
import { LoginPayload } from '../models/auth.types';
import { AuthService } from './auth.service';
import { ADMIN_DEV_CREDENTIALS, ADMIN_TEST_TOKEN, ADMIN_USE_BEARER } from './admin-token';

@Injectable({ providedIn: 'root' })
export class AdminSessionService {
  readonly token$ = defer(() => {
    const stored = this.getStoredToken();
    if (stored && this.isTokenValid(stored)) {
      return of(stored);
    }

    if (stored) {
      this.clearStoredToken();
    }

    if (
      ADMIN_DEV_CREDENTIALS.password &&
      (ADMIN_DEV_CREDENTIALS.email || ADMIN_DEV_CREDENTIALS.username)
    ) {
      const payload: LoginPayload = {
        password: ADMIN_DEV_CREDENTIALS.password
      };

      if (ADMIN_DEV_CREDENTIALS.email) {
        payload.email = ADMIN_DEV_CREDENTIALS.email;
      }

      if (ADMIN_DEV_CREDENTIALS.username) {
        payload.username = ADMIN_DEV_CREDENTIALS.username;
      }

      return this.authService.login(payload).pipe(
        map((response) => this.extractToken(response)),
        tap((token) => this.storeToken(token))
      );
    }

    if (ADMIN_TEST_TOKEN) {
      this.storeToken(ADMIN_TEST_TOKEN);
      return of(ADMIN_TEST_TOKEN);
    }

    return throwError(() => new Error('Admin token or credentials missing.'));
  }).pipe(shareReplay(1));

  readonly authHeader$ = this.token$.pipe(
    map((token) => {
      if (!token) {
        throw new Error('Admin token missing from auth response.');
      }
      if (ADMIN_USE_BEARER) {
        return token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      }
      return token.replace(/^Bearer\s+/i, '');
    })
  );

  constructor(private readonly authService: AuthService) {}

  private extractToken(response: unknown) {
    if (!response || typeof response !== 'object') {
      throw new Error('Invalid auth response.');
    }

    const typed = response as {
      token?: string;
      accessToken?: string;
      data?: { token?: string; accessToken?: string };
    };

    const token =
      typed.data?.token || typed.data?.accessToken || typed.token || typed.accessToken || '';

    if (!token) {
      throw new Error('Token not found in auth response.');
    }

    return token;
  }

  private getStoredToken() {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem('admin_auth_token');
  }

  private storeToken(token: string) {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem('admin_auth_token', token);
  }

  private clearStoredToken() {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.removeItem('admin_auth_token');
  }

  private isTokenValid(token: string, skewSeconds = 60) {
    const payload = this.parseJwt(token);
    if (!payload || typeof payload.exp !== 'number') {
      return true;
    }
    const nowSeconds = Date.now() / 1000;
    return nowSeconds < payload.exp - skewSeconds;
  }

  private parseJwt(token: string): { exp?: number } | null {
    const raw = token.replace(/^Bearer\s+/i, '');
    const parts = raw.split('.');
    if (parts.length < 2) {
      return null;
    }
    const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = payload + '='.repeat((4 - (payload.length % 4)) % 4);

    try {
      const decoded = atob(padded);
      return JSON.parse(decoded) as { exp?: number };
    } catch {
      return null;
    }
  }
}
