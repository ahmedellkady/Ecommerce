import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { catchError, combineLatest, map, Observable, of, shareReplay, switchMap } from 'rxjs';
import { PaginatedResponse } from '../../../core/models/shared.types';
import { IOrder } from '../../../core/models/order.types';
import { IProduct } from '../../../core/models/product.types';
import { IUser } from '../../../core/models/user.types';
import { AdminSessionService } from '../../../core/services/admin-session.service';
import { OrderService } from '../../../core/services/order.service';
import { ProductService } from '../../../core/services/product.service';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent {
  private readonly adminSession = inject(AdminSessionService);
  readonly summary$: Observable<{
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
  }>;
  readonly recentOrders$: Observable<IOrder[]>;
  readonly newUsers$: Observable<IUser[]>;
  readonly products$: Observable<IProduct[]>;
  readonly roleUsers$: Observable<IUser[]>;
  readonly trackById = (_: number, item: { _id: string }) => item._id;

  constructor(
    private readonly orderService: OrderService,
    private readonly productService: ProductService,
    private readonly userService: UserService
  ) {
    const authHeader$ = this.adminSession.authHeader$;
    const usersResponse$ = authHeader$.pipe(
      switchMap((token) => this.userService.getAll(token, { page: 1, limit: 5, sort: '-createdAt' })),
      catchError(() => of(this.emptyPage<IUser>())),
      shareReplay(1)
    );

    const productsResponse$ = this.productService
      .getAll({ page: 1, limit: 6, sort: '-createdAt' })
      .pipe(
        catchError(() => of(this.emptyPage<IProduct>())),
        shareReplay(1)
      );

    const ordersResponse$ = authHeader$.pipe(
      switchMap((token) => this.orderService.getAll(token, { page: 1, limit: 5, sort: '-createdAt' })),
      catchError(() => of(this.emptyPage<IOrder>())),
      shareReplay(1)
    );

    this.newUsers$ = usersResponse$.pipe(map((response) => response.data));
    this.roleUsers$ = usersResponse$.pipe(map((response) => response.data));
    this.products$ = productsResponse$.pipe(map((response) => response.data));
    this.recentOrders$ = ordersResponse$.pipe(map((response) => response.data));

    this.summary$ = combineLatest([usersResponse$, productsResponse$, ordersResponse$]).pipe(
      map(([users, products, orders]) => ({
        totalUsers: users.total ?? users.data.length,
        totalProducts: products.total ?? products.data.length,
        totalOrders: orders.total ?? orders.data.length,
        totalRevenue: orders.data.reduce((sum, order) => sum + order.totalAmount, 0)
      }))
    );
  }

  private emptyPage<T>(): PaginatedResponse<T> {
    return {
      status: 0,
      success: false,
      message: 'empty',
      data: [],
      total: 0,
      page: 1,
      limit: 0,
      totalPages: 0
    };
  }
}
