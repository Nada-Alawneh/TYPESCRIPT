import { Component, inject } from '@angular/core';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  private productService = inject(ProductService);
  products = this.productService.getProducts();
}

