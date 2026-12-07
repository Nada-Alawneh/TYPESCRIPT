import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { CartItem, Customer, Order } from '../models/order.model';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private products = inject(ProductService);

  items: CartItem[] = [];
  order?: Order;
  submitting = false;

  add(product: Product) {
    const item = this.items.find(item => item.product.id === product.id);
    if (item) {
      return this.increase(item);
    }
    if (product.stock === 0) {
      return false;
    }
    this.items.push({ product, quantity: 1 });
    return true;
  }

  increase(item: CartItem) {
    const stock = item.product.stock;
    if (stock !== undefined && item.quantity >= stock) {
      return false;
    }
    item.quantity += 1;
    return true;
  }

  decrease(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    }
  }

  remove(item: CartItem) {
    this.items = this.items.filter(cartItem => cartItem !== item);
  }

  unitPrice(item: CartItem) {
    return this.products.salePrice(item.product);
  }

  subtotal(item: CartItem) {
    return Math.round(this.unitPrice(item) * 100) * item.quantity / 100;
  }

  total() {
    const cents = this.items.reduce((sum, item) => sum + Math.round(this.subtotal(item) * 100), 0);
    return cents / 100;
  }

  submit(customer: Customer, items: CartItem[], total: number) {
    return this.http.post<{ id: number }>('https://dummyjson.com/carts/add', {
      userId: 1,
      products: items.map(item => ({ id: item.product.id, quantity: item.quantity })),
      customer,
      total
    });
  }
}
