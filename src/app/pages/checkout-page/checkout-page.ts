import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { IProduct } from '../../core/models/product.types';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../core/services/payment.service';
import { ToastrService } from 'ngx-toastr';

interface CartItem {
  productId: string;
  count: number;
}

interface CheckoutItem {
  product: IProduct;
  quantity: number;
}

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css'
})
export class CheckoutPage implements OnInit {
  private productService = inject(ProductService);
  private orderService = inject(OrderService);
  private authService = inject(AuthService);
  private paymentService = inject(PaymentService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private toast = inject(ToastrService);
  checkoutItems = signal<CheckoutItem[]>([]);
  subtotal = signal(0);
  tax = signal(0.1);
  total = signal(0);
  loading = signal(true);

  checkoutForm = this.fb.group({
    customerName: ['', Validators.required],
    customerEmail: ['', [Validators.required, Validators.email]],
    customerPhone: ['', Validators.required],
    address: ['', Validators.required],
    additionalInfo: [''],
    paymentMethod: ['CASH', Validators.required]
  });

  async ngOnInit() {
    this.prefillUserData();
    await this.loadCart();
  }

  prefillUserData() {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.checkoutForm.patchValue({
        customerName: user.name || user.username,
        customerEmail: user.email,
        customerPhone: user.phone || ''
      });
    }
  }

  async loadCart() {
    const raw = localStorage.getItem('cart');
    let cart: CartItem[] = [];
    if (raw) {
      try { cart = JSON.parse(raw); } catch (e) {}
    }

    const items: CheckoutItem[] = [];
    let sub = 0;
    
    for (const item of cart) {
      try {
        const res = await firstValueFrom(this.productService.getById(item.productId));
        if (res.data) {
          items.push({ product: res.data, quantity: item.count });
          sub += res.data.price * item.count;
        }
      } catch (e) {
        console.error('Failed to load product', item.productId);
      }
    }
    this.checkoutItems.set(items);
    this.subtotal.set(sub);
    this.total.set(sub + this.tax());
    this.loading.set(false);
  }

  async placeOrder() {
    if (this.checkoutForm.invalid || this.checkoutItems().length === 0) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    try {
      const token = this.authService.getToken();
      if (!token) throw new Error('Not logged in');
      const val = this.checkoutForm.value;
      const user = this.authService.getCurrentUser();
      const payload: any = {
        orderItems: this.checkoutItems().map(ci => ({
          productId: ci.product._id!,
          quantity: ci.quantity
        })),
        paymentMethod: val.paymentMethod as 'CARD' | 'CASH',
        shippingAddress: val.address! + (val.additionalInfo ? ' - ' + val.additionalInfo : ''),
        customerName: val.customerName!,
        customerEmail: val.customerEmail!,
        customerPhone: val.customerPhone!
      };
      
      if (user && user._id) {
        payload.customer = user._id;
      }

      if (payload.paymentMethod === 'CARD') {
        const response: any = await firstValueFrom(
          this.paymentService.createCheckoutSession(payload)
        );

        window.location.href = response.data.url;
        return;
      }

      await firstValueFrom(this.orderService.create(token, payload));
      localStorage.removeItem('cart');
      this.toast.success('Order placed successfully!');
      this.router.navigate(['/']);
    } catch (e) {
      console.error('Failed to place order', e);
      this.toast.error('Error placing order');
    } finally {
      this.loading.set(false);
    }
  }

  getImageUrl(product: IProduct) {
    return product.images?.[0] || 'https://static.vecteezy.com/system/resources/previews/048/910/778/non_2x/default-image-missing-placeholder-free-vector.jpg';
  }
}
