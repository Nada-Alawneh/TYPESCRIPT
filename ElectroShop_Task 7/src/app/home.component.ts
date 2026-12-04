import { Component, inject } from '@angular/core';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private productService = inject(ProductService);

  products = this.productService.getProducts();
  availableCount = this.products.filter(product => product.isAvailable).length;
  discountedCount = this.products.filter(product => product.discount > 0).length;
}
