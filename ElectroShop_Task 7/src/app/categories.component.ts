import { Component, inject } from '@angular/core';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html'
})
export class CategoriesComponent {
  private productService = inject(ProductService);
  products = this.productService.getProducts();
  categories: string[] = [];

  selectedCategory = '';
  selectedProducts: Product[] = [];

  ngOnInit(): void {
    for (const product of this.products) {
      if (!this.categories.includes(product.category)) {
        this.categories.push(product.category);
      }
    }

    if (this.categories.length > 0) {
      this.selectCategory(this.categories[0]);
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.selectedProducts = this.products.filter(product => product.category === category);
  }

  countProducts(category: string): number {
    return this.products.filter(product => product.category === category).length;
  }
}


