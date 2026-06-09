import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminSessionService {
  constructor(private readonly authService: AuthService) {}

  get token$(): Observable<string> {
    const token = this.authService.getToken();
    if (token) {
      return of(token);
    }
    return throwError(() => new Error('No admin token found. Please log in.'));
  }

  get authHeader$(): Observable<string> {
    return this.token$;
  }
}
