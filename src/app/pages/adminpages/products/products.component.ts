import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { BehaviorSubject, Observable, catchError, map, of, switchMap, take } from 'rxjs';
import { CreateProductPayload, IProduct, ProductVariant } from '../../../core/models/product.types';
import { AdminSessionService } from '../../../core/services/admin-session.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  readonly products$: Observable<IProduct[]>;
  variantError: string | null = null;
  formError: string | null = null;
  colorError: string | null = null;
  newProduct = this.createDefaultProduct();
  showForm = false;
  readonly trackById = (_: number, item: { _id: string }) => item._id;
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  constructor(
    private readonly productService: ProductService,
    private readonly adminSession: AdminSessionService
  ) {
    this.products$ = this.refresh$.pipe(
      switchMap(() =>
        this.productService.getAll({ page: 1, limit: 50, sort: '-createdAt' }).pipe(
          map((response) => response.data),
          catchError(() => of([] as IProduct[]))
        )
      )
    );
  }

  openForm() {
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  addProduct(form: NgForm) {
    this.variantError = null;
    this.formError = null;
    this.colorError = null;

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const payload: CreateProductPayload = {
      title: this.newProduct.title.trim(),
      brand: this.newProduct.brand.trim(),
      description: this.newProduct.description.trim(),
      price: Number(this.newProduct.price),
      category: this.newProduct.category.trim(),
      isActive: this.newProduct.isActive
    };

    if (this.newProduct.stock !== null && this.newProduct.stock !== undefined) {
      payload.stock = Number(this.newProduct.stock);
    }

    const colorValue = this.newProduct.color.trim();
    if (colorValue) {
      if (!this.isObjectId(colorValue)) {
        this.colorError = 'Color must be a valid ObjectId (24 hex characters).';
        return;
      }
      payload.color = colorValue;
    }

    const rawVariants = this.newProduct.variants.trim();
    if (rawVariants) {
      const parsed = this.parseVariants(rawVariants);
      if (!parsed) {
        this.variantError = 'Variants must be a JSON array like [{"size":"M","stock":10}].';
        return;
      }
      if (parsed.length) {
        payload.variants = parsed;
      }
    }

    this.adminSession.authHeader$
      .pipe(
        take(1),
        switchMap((token) => this.productService.create(token, payload))
      )
      .subscribe({
        next: () => {
          this.refresh$.next();
          this.resetForm(form);
        },
        error: () => {
          this.formError = 'Failed to add product. Please check the API connection.';
        }
      });
  }

  resetForm(form: NgForm) {
    this.newProduct = this.createDefaultProduct();
    form.resetForm(this.newProduct);
    this.variantError = null;
    this.colorError = null;
  }

  private parseVariants(raw: string): Omit<ProductVariant, '_id'>[] | null {
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return null;
      }

      const variants = parsed
        .map((item) => ({
          size: typeof item.size === 'string' ? item.size.trim() : '',
          stock: Number(item.stock)
        }))
        .filter((item) => item.size && Number.isFinite(item.stock));

      return variants;
    } catch {
      return null;
    }
  }

  private createDefaultProduct() {
    return {
      title: '',
      brand: '',
      description: '',
      price: null as number | null,
      category: '',
      stock: null as number | null,
      variants: '',
      color: '',
      isActive: true
    };
  }

  private isObjectId(value: string) {
    return /^[0-9a-fA-F]{24}$/.test(value);
  }
}
