import { Component, inject, Input } from '@angular/core';
import { IProduct } from '../../core/models/product.types';
import { ICategory } from '../../core/models/category.types';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

type CartItem = { productId: string; count: number };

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
  toast = inject(ToastrService);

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

  goToDetails() {
    if (this.product._id) {
      this.router.navigate(['/products', this.product._id]);
    }
  }

  get countInCart(): number {
    const productId = this.product?._id;
    if (!productId) return 0;
    return this.readCart().find((i) => i?.productId === productId)?.count ?? 0;
  }

  addToCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const productId = this.product._id;
    if (!productId) return;

    const cart = this.readCart();
    const existing = cart.find((i) => i?.productId === productId);
    if (existing) existing.count = (existing.count ?? 0) + 1;
    else cart.push({ productId, count: 1 });

    const nextQty = cart.find((i) => i?.productId === productId)?.count ?? 1;
    this.writeCart(cart, `${this.product.title} — Qty: ${nextQty}`);
  }

  increaseQty() {
    this.addToCart();
  }

  decreaseQty() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const productId = this.product?._id;
    if (!productId) return;

    const cart = this.readCart();
    const existing = cart.find((i) => i?.productId === productId);
    if (!existing) return;

    existing.count = (existing.count ?? 0) - 1;
    if (existing.count <= 0) {
      this.writeCart(cart.filter((i) => i?.productId !== productId), `${this.product.title} removed from cart`);
      return;
    }

    this.writeCart(cart, `${this.product.title} — Qty: ${existing.count}`);
  }

  removeFromCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const productId = this.product?._id;
    if (!productId) return;

    const cart = this.readCart().filter((i) => i?.productId !== productId);
    this.writeCart(cart, `${this.product.title} removed from cart`);
  }

  private readCart(): CartItem[] {
    const raw = localStorage.getItem("cart");
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((x) => x && typeof x.productId === 'string')
        .map((x) => ({ productId: x.productId, count: Number(x.count ?? 0) || 0 }))
        .filter((x) => x.count > 0);
    } catch {
      return [];
    }
  }

  private writeCart(cart: CartItem[], toastMessage?: string) {
    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new CustomEvent('cart:changed', { detail: { cart } }));

    if (toastMessage) this.toast.success(toastMessage);
  }
}
