import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, Observable, catchError, finalize, map, of, switchMap, take, tap } from 'rxjs';
import { IUser } from '../../../core/models/user.types';
import { AdminSessionService } from '../../../core/services/admin-session.service';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  users$: Observable<IUser[]>;
  readonly trackById = (_: number, item: { _id: string }) => item._id;
  private readonly refresh$ = new BehaviorSubject<void>(undefined);
  isLoading = true;
  deleteInProgressId: string | null = null;
  actionMessage: string | null = null;
  actionError: string | null = null;

  constructor(
    private readonly userService: UserService,
    private readonly adminSession: AdminSessionService
  ) {
    this.users$ = this.refresh$.pipe(
      tap(() => {
        this.isLoading = true;
        this.actionError = null;
      }),
      switchMap(() => this.adminSession.authHeader$),
      switchMap((token) =>
        this.userService.getAll(token, { page: 1, limit: 50, sort: '-createdAt' }).pipe(
          map((response) => response.data),
          catchError(() => {
            this.actionError = 'Failed to load users.';
            return of([] as IUser[]);
          }),
          finalize(() => {
            this.isLoading = false;
          })
        )
      )
    );
  }

  removeUser(user: IUser) {
    if (!confirm('Are you sure you want to remove this user?')) {
      return;
    }

    this.actionMessage = null;
    this.actionError = null;
    this.deleteInProgressId = user._id;

    this.adminSession.authHeader$
      .pipe(
        take(1),
        switchMap((token) => this.userService.delete(token, user._id)),
        tap((response) => {
          if (response?.success) {
            this.actionMessage = `User ${user.name || user._id} removed successfully.`;
            this.refresh$.next();
          } else {
            this.actionError = 'Failed to remove user. Please try again.';
          }
        }),
        catchError(() => {
          this.actionError = 'Failed to remove user. Please try again.';
          return of(null);
        }),
        finalize(() => {
          this.deleteInProgressId = null;
        })
      )
      .subscribe();
  }
}
