import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  private route = inject(ActivatedRoute);
  productService = inject(ProductService);

  heading = 'Electronics Products';
  offers = false;
  products = signal<Product[]>([]);
  status = signal('Loading products...');

  ngOnInit() {
    this.offers = this.route.snapshot.data['offers'] === true;
    if (this.offers) {
      this.heading = 'Special Offers';
    }
    const slug = this.route.snapshot.paramMap.get('category');
    const category = this.productService.categories.find(category => category.slug === slug);
    if (slug && !category) {
      this.status.set('Category not found.');
      return;
    }
    const request = category
      ? this.productService.getProductsByCategory(category.slug)
      : this.productService.getProducts();

    if (category) {
      this.heading = category.name;
    }

    request.subscribe({
      next: response => {
        let products = response.products.filter(product => this.productService.isElectronics(product));
        if (this.offers) {
          products = products.filter(product => (product.discountPercentage || 0) > 0);
        }
        this.products.set(products);
        this.status.set(products.length ? '' : 'No products found.');
      },
      error: () => this.status.set('Could not load products. Reload the page to try again.')
    });
  }
}
