import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, Observable, catchError, map, of, switchMap, take } from 'rxjs';
import { IOrder, OrderStatus } from '../../../core/models/order.types';
import { AdminSessionService } from '../../../core/services/admin-session.service';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent {
  readonly orders$: Observable<IOrder[]>;
  private readonly refresh$ = new BehaviorSubject<void>(undefined);
  readonly statusOptions: OrderStatus[] = [
    'PENDING',
    'PROCESSING',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED'
  ];
  readonly trackById = (_: number, item: { _id: string }) => item._id;

  selectedOrder: IOrder | null = null;
  selectedStatus: OrderStatus = 'PENDING';

  constructor(
    private readonly orderService: OrderService,
    private readonly adminSession: AdminSessionService
  ) {
    this.orders$ = this.refresh$.pipe(
      switchMap(() => this.adminSession.authHeader$),
      switchMap((token) =>
        this.orderService.getAll(token, { page: 1, limit: 50, sort: '-createdAt' })
      ),
      map((response) => response.data),
      catchError(() => of([] as IOrder[]))
    );
  }

  openStatus(order: IOrder) {
    this.selectedOrder = order;
    this.selectedStatus = this.normalizeStatus(order.status);
  }

  closeStatus() {
    this.selectedOrder = null;
  }

  onStatusChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.selectedStatus = this.normalizeStatus(target.value);
  }

  applyStatus() {
    if (!this.selectedOrder) {
      return;
    }
    const orderId = this.selectedOrder._id;
    const nextStatus = this.normalizeStatus(this.selectedStatus);
    this.adminSession.authHeader$
      .pipe(
        take(1),
        switchMap((token) => this.orderService.update(token, orderId, { status: nextStatus }))
      )
      .subscribe({
        next: () => {
          this.refresh$.next();
          this.closeStatus();
        }
      });
  }

  private normalizeStatus(status: string): OrderStatus {
    const upper = status.toUpperCase();
    return this.statusOptions.includes(upper as OrderStatus) ? (upper as OrderStatus) : 'PENDING';
  }
}
