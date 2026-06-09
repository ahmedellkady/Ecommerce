import { Component } from '@angular/core';
import { ProductsPage } from '../products-page/products-page';
@Component({
  selector: 'app-sales',
  imports: [ProductsPage],
  templateUrl: './sales.html',
  styleUrl: './sales.css',
})
export class Sales {}
