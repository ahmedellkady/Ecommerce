import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { AuthUser } from '../../core/models/auth.types';
import { IOrder } from '../../core/models/order.types';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage implements OnInit {
  private authService = inject(AuthService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  user = signal<AuthUser | null>(null);
  orders = signal<IOrder[]>([]);
  loadingOrders = signal(true);

  async ngOnInit() {
    this.user.set(this.authService.getCurrentUser());
    if (!this.user()) {
      this.router.navigate(['/login']);
      return;
    }
    await this.loadMyOrders();
  }

  async loadMyOrders() {
    try {
      const token = this.authService.getToken();
      if (token) {
        const res = await firstValueFrom(this.orderService.getMyOrders(token));
        this.orders.set(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load orders', err);
    } finally {
      this.loadingOrders.set(false);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
