import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  template: `
    @if (product) {
      <h1>{{ product.name }}</h1>
      <img [src]="product.image" [alt]="product.name" width="200">

      <p>{{ product.description }}</p>
      <p>Price: {{ product.price }}</p>
      <p>Category: {{ product.category }}</p>
      <p>{{ product.isAvailable ? 'Available' : 'Out of stock' }}</p>
      <p>Discount: {{ product.discount }}%</p>
    } @else {
      <h1>Product not found</h1>
    }

    <a routerLink="/products">Back to Products</a>
  `
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  private id = Number(this.route.snapshot.paramMap.get('id'));
  product = this.productService.getProductById(this.id);
}