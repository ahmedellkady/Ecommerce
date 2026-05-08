import { Component, computed, inject, Input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../core/models/product.types';
import { ProductCardComponent } from '../../shared/product-card/product-card';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products-page',
  imports: [ProductCardComponent],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})
export class ProductsPage implements OnInit {
  @Input() sales: boolean = false;
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toast = inject(ToastrService);

  products = signal<IProduct[]>([]);
  loading = signal<boolean>(true);
  currentPage = signal<number>(1);
  limit = signal<number>(10);
  totalPages = signal<number>(1);
  total = signal<number>(0);
  pagesArray = computed(() => {
    const total = Math.max(1, this.totalPages());
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  ngOnInit() {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          const page = Number(params['page'] ?? 1);
          const limit = Number(params['limit'] ?? 10);

          const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
          const safeLimit = Number.isFinite(limit) && limit >= 1 ? Math.floor(limit) : 10;

          this.currentPage.set(safePage);
          this.limit.set(safeLimit);
          this.loading.set(true);

          return this.productService.getAll({
            page: safePage,
            limit: safeLimit,
            sort: '-createdAt',
          });
        }),
      )
      .subscribe({
        next: (res) => {
          this.products.set(res.data);
          this.totalPages.set(res.totalPages || 1);
          this.total.set(res.total || 0);
          this.loading.set(false);
        },
        error: () => {
          this.toast.error('Failed to load products');
          this.loading.set(false);
        },
      });
  }

  goToPage(page: number) {
    const safeTotalPages = Math.max(1, this.totalPages());
    const safePage = Math.min(Math.max(1, Math.floor(page)), safeTotalPages);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: safePage },
      queryParamsHandling: 'merge',
    });
  }

  getTitle() {
    return this.sales ? 'Products on Sale' : 'All Products';
  }
}
