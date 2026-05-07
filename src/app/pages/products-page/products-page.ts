import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../core/models/product.types';
import { ProductCardComponent } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-products-page',
  imports: [ProductCardComponent],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})
export class ProductsPage implements OnInit {
  @Input() sales: boolean = false;
  private productService = inject(ProductService);
  products: IProduct[] = [];
  loading = signal<boolean>(true);

  ngOnInit() {
    this.productService.getAll({ page: 1, limit: 20, sort: '-createdAt' }).subscribe({
      next: (res) => {
        this.products = res.data;
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
  getTitle() {
    return this.sales ? 'Products on Sale' : 'All Products';
  }
}
