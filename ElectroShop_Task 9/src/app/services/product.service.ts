import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, tap } from 'rxjs';
import { Product, ProductsResponse } from '../models/product.model';
import { ProductChanges } from '../models/product-changes.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private api = 'https://dummyjson.com/products';

  // DummyJSON returns simulated changes, so keep the results during this session.
  private updatedProducts = new Map<number, Product>();
  private deletedIds = new Set<number>();

  categories = [
    { name: 'Laptops', slug: 'laptops' },
    { name: 'Smartphones', slug: 'smartphones' },
    { name: 'Tablets', slug: 'tablets' },
    { name: 'Mobile Accessories', slug: 'mobile-accessories' }
  ];

  getProducts() {
    return this.http.get<ProductsResponse>(this.api + '?limit=0').pipe(
      map(response => ({ products: this.applyChanges(response.products) }))
    );
  }

  getProduct(id: string) {
    return this.http.get<Product>(this.api + '/' + encodeURIComponent(id)).pipe(
      map(product => {
        if (this.deletedIds.has(product.id)) {
          return undefined;
        }
        return this.updatedProducts.get(product.id) || product;
      })
    );
  }

  getProductsByCategory(category: string) {
    const url = this.api + '/category/' + category + '?limit=0';
    return this.http.get<ProductsResponse>(url).pipe(
      map(response => {
        const products = this.applyChanges(response.products);
        for (const product of this.updatedProducts.values()) {
          if (product.category === category && !products.some(item => item.id === product.id)) {
            products.push(product);
          }
        }
        return { products: products.filter(product => product.category === category) };
      })
    );
  }

  updateProduct(product: Product, changes: ProductChanges) {
    const body = {
      ...changes,
      images: [changes.thumbnail, ...product.images.slice(1)]
    };
    return this.http.put<Product>(this.api + '/' + product.id, body).pipe(
      tap(updatedProduct => this.updatedProducts.set(updatedProduct.id, updatedProduct))
    );
  }

  deleteProduct(id: number) {
    return this.http.delete<Product & { isDeleted: boolean }>(this.api + '/' + id).pipe(
      tap(response => {
        if (response.isDeleted) {
          this.updatedProducts.delete(id);
          this.deletedIds.add(id);
        }
      })
    );
  }

  isElectronics(product: Product) {
    return this.categories.some(category => category.slug === product.category);
  }

  salePrice(product: Product) {
    const discount = product.discountPercentage || 0;
    return Math.round(product.price * (100 - discount)) / 100;
  }

  private applyChanges(products: Product[]) {
    return products
      .filter(product => !this.deletedIds.has(product.id))
      .map(product => this.updatedProducts.get(product.id) || product);
  }
}
