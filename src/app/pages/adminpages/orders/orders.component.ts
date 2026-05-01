import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminDataService } from '../../../core/services/admin-data.service';
import { IOrder, OrderStatus } from '../../../core/models/order.types';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent {
  private readonly adminData = inject(AdminDataService);
  readonly orders$ = inject(AdminDataService).orders$;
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
    const nextStatus = this.normalizeStatus(this.selectedStatus);
    this.adminData.updateOrderStatus(this.selectedOrder._id, nextStatus);
    this.closeStatus();
  }

  private normalizeStatus(status: string): OrderStatus {
    const upper = status.toUpperCase();
    return this.statusOptions.includes(upper as OrderStatus) ? (upper as OrderStatus) : 'PENDING';
  }
}
