import { Component, inject, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.types';
import { ICategory } from '../../../core/models/category.types';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCardComponent {
  @Input({required: true}) product!: IProduct;
  auth = inject(AuthService);
  router = inject(Router);
  get stars(): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(this.product.rating));
  }

  get imageUrl(): string {
    return this.product.images?.[0] || 'https://static.vecteezy.com/system/resources/previews/048/910/778/non_2x/default-image-missing-placeholder-free-vector.jpg';
  }

  get categoryName(): string {
    const cat = this.product.category;
    return cat ? (cat as ICategory).name : '';
  }

  addToCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const key = 'cart';
    const productId = this.product._id;
    if (!productId) return;

    const raw = localStorage.getItem(key);
    let cart: Array<{ productId: string; count: number }> = [];

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) cart = parsed;
      } catch {
        cart = [];
      }
    }

    const existing = cart.find((i) => i?.productId === productId);
    if (existing) existing.count = (existing.count ?? 0) + 1;
    else cart.push({ productId, count: 1 });
    console.log(cart);
    localStorage.setItem(key, JSON.stringify(cart));
  }
}
