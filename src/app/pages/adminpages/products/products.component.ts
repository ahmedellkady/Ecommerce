import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable } from 'rxjs';
import { AdminDataService } from '../../../core/services/admin-data.service';
import { CreateProductPayload, IProduct, ProductVariant } from '../../../core/models/product.types';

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
  newProduct = this.createDefaultProduct();
  showForm = false;
  readonly trackById = (_: number, item: { _id: string }) => item._id;

  constructor(private readonly adminData: AdminDataService) {
    this.products$ = adminData.products$;
  }

  openForm() {
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  addProduct(form: NgForm) {
    this.variantError = null;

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

    if (this.newProduct.color.trim()) {
      payload.color = this.newProduct.color.trim();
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

    this.adminData.addProduct(payload);
    this.resetForm(form);
  }

  resetForm(form: NgForm) {
    this.newProduct = this.createDefaultProduct();
    form.resetForm(this.newProduct);
    this.variantError = null;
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
}
