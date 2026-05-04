import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { IProduct } from '../../core/models/product.types';
import { ProductCardComponent } from '../products-page/product-card/product-card';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  toast = inject(ToastrService);
  private productService = inject(ProductService);
  products: IProduct[] = [];
  loading = signal<boolean>(true);

  ngOnInit() {
    this.productService.getAll({ page: 1, limit: 8, sort: '-createdAt' }).subscribe({
      next: (res) => {
        this.products = res.data;
        console.log(this.products);
        this.loading.set(false);
      },
      error: (error) => {
        this.toast.error(error.message);
        this.loading.set(false);
      },
    });
  }
}
