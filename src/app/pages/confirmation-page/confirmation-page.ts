import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaymentService } from '../../core/services/payment.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmation-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmation-page.html',
  styleUrl: './confirmation-page.css'
})
export class ConfirmationPage {
  loading = signal(false);
  errorMessage = signal('');
  order = signal<any>(null);

  constructor(
    private route: ActivatedRoute,
    private paymentService: PaymentService
  ) {
    this.verifyPayment();
  }

  verifyPayment() {
    const sessionId = this.route.snapshot.queryParamMap.get('session_id');

    if (!sessionId) {
      this.errorMessage.set('Missing Stripe session ID.');
      return;
    }

    this.loading.set(true);

    this.paymentService.verifySession(sessionId).subscribe({
      next: (response: any) => {
        this.order.set(response.data.order);
        localStorage.removeItem('cart');
        this.loading.set(false);
      },
      error: (error: any) => {
        this.errorMessage.set(
          error.error?.message || 'Payment verification failed.'
        );
        this.loading.set(false);
      }
    });
  }
}