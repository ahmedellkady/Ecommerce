import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { IProduct, ProductVariant } from '../../core/models/product.types';
import { ICategory } from '../../core/models/category.types';

type CartItem = { productId: string; count: number };

const DEFAULT_IMG =
  'https://static.vecteezy.com/system/resources/previews/048/910/778/non_2x/default-image-missing-placeholder-free-vector.jpg';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  auth = inject(AuthService);

  product = signal<IProduct | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  slideIndex = signal(0);
  selectedSize = signal('');
  qty = signal(1);

  private readonly cartKey = 'cart';

  get images(): string[] {
    const imgs = this.product()?.images;
    return imgs && imgs.length > 0 ? imgs : [DEFAULT_IMG];
  }

  get currentImage(): string {
    return this.images[this.slideIndex()];
  }

  get stars(): boolean[] {
    const r = this.product()?.rating ?? 0;
    return Array.from({ length: 5 }, (_, i) => i < Math.round(r));
  }

  get categoryName(): string {
    const cat = this.product()?.category;
    if (!cat) return '';
    return typeof cat === 'string' ? cat : (cat as ICategory).name;
  }

  get variants(): ProductVariant[] {
    return this.product()?.variants ?? [];
  }

  get countInCart(): number {
    const id = this.product()?._id;
    if (!id) return 0;
    return this.readCart().find((i) => i?.productId === id)?.count ?? 0;
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/products']);
      return;
    }
    this.productService.getById(id).subscribe({
      next: (res) => {
        this.product.set(res.data ?? null);
        if (res.data?.variants?.length) {
          this.selectedSize.set(res.data.variants[0].size);
        }
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Product not found.');
        this.loading.set(false);
      },
    });
  }

  prevSlide() {
    const len = this.images.length;
    this.slideIndex.set((this.slideIndex() - 1 + len) % len);
  }

  nextSlide() {
    this.slideIndex.set((this.slideIndex() + 1) % this.images.length);
  }

  goToSlide(i: number) {
    this.slideIndex.set(i);
  }

  addToCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const id = this.product()?._id;
    if (!id) return;

    const cart = this.readCart();
    const existing = cart.find((i) => i?.productId === id);
    if (existing) existing.count += this.qty();
    else cart.push({ productId: id, count: this.qty() });
    this.writeCart(cart);
  }

  increaseQty() {
    this.addToCart();
  }

  decreaseQty() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const id = this.product()?._id;
    if (!id) return;
    const cart = this.readCart();
    const existing = cart.find((i) => i?.productId === id);
    if (!existing) return;
    existing.count -= 1;
    if (existing.count <= 0) {
      this.writeCart(cart.filter((i) => i?.productId !== id));
    } else {
      this.writeCart(cart);
    }
  }

  removeFromCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    const id = this.product()?._id;
    if (!id) return;
    this.writeCart(this.readCart().filter((i) => i?.productId !== id));
  }

  private readCart(): CartItem[] {
    const raw = localStorage.getItem(this.cartKey);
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

  private writeCart(cart: CartItem[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }
}
