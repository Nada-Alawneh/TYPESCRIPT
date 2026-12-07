import { Component, inject, signal } from '@angular/core';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.component.html'
})
export class ProductManagementComponent {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  status = signal('Loading products...');
  message = signal('');
  error = signal('');
  selectedProduct?: Product;
  deleting = signal(false);

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: response => {
        this.products.set(response.products);
        this.status.set(response.products.length ? '' : 'No products to manage.');
      },
      error: () => this.status.set('Could not load products. Reload the page to try again.')
    });
  }

  selectForDelete(product: Product) {
    this.message.set('');
    this.error.set('');
    this.selectedProduct = product;
  }

  confirmDelete(product: Product) {
    if (this.deleting()) {
      return;
    }
    this.deleting.set(true);
    this.error.set('');

    this.productService.deleteProduct(product.id).subscribe({
      next: response => {
        this.deleting.set(false);
        if (!response.isDeleted) {
          this.error.set('The API did not confirm deletion. Please try again.');
          return;
        }
        this.products.set(this.products().filter(item => item.id !== product.id));
        this.selectedProduct = undefined;
        this.message.set(product.title + ' was deleted successfully.');
        if (!this.products().length) {
          this.status.set('No products to manage.');
        }
      },
      error: () => {
        this.deleting.set(false);
        this.error.set('Could not delete the product. Please try again.');
      }
    });
  }
}
