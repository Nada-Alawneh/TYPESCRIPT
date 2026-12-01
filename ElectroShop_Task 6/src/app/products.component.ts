import { Component, inject } from '@angular/core';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  template: `
    <h1>Products</h1>

    @for (product of products; track product.id) {
      <div>
        <br><img [src]="product.image" [alt]="product.name" width="150">

        <h2>{{ product.name }}</h2>
        <p>Price: {{ product.price }}</p>
        <p>Category: {{ product.category }}</p>

        @if (product.isAvailable) {
          <p>Available</p>
        } @else {
          <p>Out of stock</p>
        }

        @if (product.discount > 0) {
          <p>Discount: {{ product.discount }}%</p>
        }

        <a [routerLink]="['/products', product.id]">View Details</a>
        <button type="button" (click)="deleteProduct(product.id)">Delete</button>
      </div>
    } @empty {
      <p>No products available.</p>
    }
  `
})
export class ProductsComponent {
  private productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.products = products;
    });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }
}
