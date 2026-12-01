import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private nextId = 9;

  private products: Product[] = [
    {
      id: 1, name: 'Headphones', description: 'Over-ear headphones for everyday listening.',
      price: 25, category: 'Accessories', isAvailable: true, discount: 10,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
    },
    {
      id: 2, name: 'Laptop', description: 'A lightweight laptop for work and study.',
      price: 450, category: 'Computers', isAvailable: false, discount: 0,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'
    },
    {
      id: 3, name: 'Smartphone', description: 'A phone with a bright display and dual camera.',
      price: 320, category: 'Phones', isAvailable: true, discount: 15,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'
    },
    {
      id: 4, name: 'Keyboard', description: 'A compact keyboard for your desk.',
      price: 35, category: 'Accessories', isAvailable: true, discount: 0,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'
    },
    {
      id: 5, name: 'Mouse', description: 'A comfortable mouse for daily use.',
      price: 18, category: 'Accessories', isAvailable: true, discount: 5,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400'
    },
    {
      id: 6, name: 'Tablet', description: 'A portable tablet for reading and streaming.',
      price: 210, category: 'Tablets', isAvailable: false, discount: 0,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'
    },
    {
      id: 7, name: 'Smartwatch', description: 'A watch with activity tracking and notifications.',
      price: 95, category: 'Wearables', isAvailable: true, discount: 20,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400'
    },
    {
      id: 8, name: 'Camera', description: 'A digital camera for photos and video.',
      price: 280, category: 'Cameras', isAvailable: false, discount: 0,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(product => product.id === id);
  }

  getNextId(): number {
    const id = this.nextId;
    this.nextId++;
    return id;
  }

  addProduct(product: Product): void {
    if (this.getProductById(product.id)) {
      return;
    }
    this.products.push(product);
  }

updateProduct(id: number, updatedProduct: Product): void {
  const index = this.products.findIndex(product => product.id === id);

  if (index >= 0) {
    this.products[index] = updatedProduct;
  }
}

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.getProducts());
  }

  getProductCount(): Observable<number> {
    return of(this.products.length);
  }
}
