import { Component, inject } from '@angular/core';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <h1>ElectroShop</h1>

    <section class="overview">
      <h2>ELECTROSHOP OVERVIEW</h2>
      <p>{{ totalProducts }} Total Products | {{ availableProducts }} Available Products</p>
    </section>

    <section>
      <h2>Featured Products</h2>

      @for (product of featuredProducts; track product.id) {
        <div>
          <h3>{{ product.name }}</h3>
          <p>Price: {{ product.price }}</p>
          <a [routerLink]="['/products', product.id]">View Details</a>
        </div>
      }
    </section>
  `
})
export class HomeComponent {
  private productService = inject(ProductService);

  featuredProducts: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;

  ngOnInit(): void {
    this.productService.getProductCount().subscribe(count => {
      this.totalProducts = count;
    });

    const products = this.productService.getProducts();

    for (const product of products) {
      if (this.featuredProducts.length < 3) {
        this.featuredProducts.push(product);
      }

      if (product.isAvailable) {
        this.availableProducts++;
      }
    }
  }
}