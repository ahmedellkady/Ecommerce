import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminDataService } from '../../../core/services/admin-data.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent {
  readonly summary$ = inject(AdminDataService).summary$;
  readonly recentOrders$ = inject(AdminDataService).getRecentOrders(5);
  readonly newUsers$ = inject(AdminDataService).getNewUsers(5);
  readonly products$ = inject(AdminDataService).getProducts(6);
  readonly roleUsers$ = inject(AdminDataService).getUsers(5);
  readonly trackById = (_: number, item: { _id: string }) => item._id;
}
