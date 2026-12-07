import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Product, ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private api = 'https://dummyjson.com/products';

  categories = [
    { name: 'Laptops', slug: 'laptops' },
    { name: 'Smartphones', slug: 'smartphones' },
    { name: 'Tablets', slug: 'tablets' },
    { name: 'Mobile Accessories', slug: 'mobile-accessories' }
  ];

  getProducts() {
    return this.http.get<ProductsResponse>(this.api + '?limit=0');
  }

  getProduct(id: string) {
    return this.http.get<Product>(this.api + '/' + encodeURIComponent(id));
  }

  getProductsByCategory(category: string) {
    return this.http.get<ProductsResponse>(this.api + '/category/' + category + '?limit=0');
  }

  isElectronics(product: Product) {
    return this.categories.some(category => category.slug === product.category);
  }

  salePrice(product: Product) {
    const discount = product.discountPercentage || 0;
    return Math.round(product.price * (100 - discount)) / 100;
  }
}
