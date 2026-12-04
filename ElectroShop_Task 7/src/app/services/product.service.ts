import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Gaming Series Laptop',
      description: 'A fast laptop with a dedicated graphics card and a high-refresh display for gaming and school projects.',
      price: 1000,
      category: 'Laptops',
      image: 'images/product-1.jpg',
      isAvailable: true,
      discount: 0.20
    },
    {
      id: 2,
      name: 'Everyday Smartphone',
      description: 'A smartphone with a bright display, dual cameras, and enough battery for a full day.',
      price: 320,
      category: 'Smartphones',
      image: 'images/product-2.jpg',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      description: 'Over-ear headphones for music, video calls, and everyday listening.',
      price: 59.9,
      category: 'Accessories',
      image: 'images/product-3.jpg',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 4,
      name: 'Game Controller',
      description: 'A wireless controller with comfortable grips for long gaming sessions.',
      price: 45,
      category: 'Gaming',
      image: 'images/product-4.jpg',
      isAvailable: false,
      discount: 0.00
    },
    {
      id: 5,
      name: 'Compact Laptop',
      description: 'A lightweight laptop with a clear display and a comfortable keyboard for work and study.',
      price: 450,
      category: 'Laptops',
      image: 'images/product-5.jpg',
      isAvailable: false,
      discount: 0.00
    },
    {
      id: 6,
      name: 'Budget Smartphone',
      description: 'An affordable Android phone for messages, photos, and browsing.',
      price: 165,
      category: 'Smartphones',
      image: 'images/product-6.jpg',
      isAvailable: true,
      discount: 0.05
    },
    {
      id: 7,
      name: 'Wireless Mouse',
      description: 'A compact wireless mouse for working at a desk or while traveling.',
      price: 18,
      category: 'Accessories',
      image: 'images/product-7.jpg',
      isAvailable: true,
      discount: 0.05
    },
    {
      id: 8,
      name: 'Gaming Headset',
      description: 'A closed-back gaming headset with a microphone for voice chat.',
      price: 72,
      category: 'Gaming',
      image: 'images/product-8.jpg',
      isAvailable: true,
      discount: 0.25
    },
    {
      id: 9,
      name: 'Electric Stove',
      description: 'A compact electric cooktop for small kitchens.',
      price: 29.5,
      category: 'Home Appliances',
      image: 'images/product-9.webp',
      isAvailable: true,
      discount: 0.00
    },
    {
      id: 10,
      name: 'Countertop Blender',
      description: 'A countertop blender for smoothies, soups, and sauces.',
      price: 65,
      category: 'Home Appliances',
      image: 'images/product-10.webp',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 11,
      name: 'Phone Charger',
      description: 'A compact wall charger for everyday use.',
      price: 8.75,
      category: 'Accessories',
      image: 'images/product-11.webp',
      isAvailable: true,
      discount: 0.00
    },
    {
      id: 12,
      name: 'Portable Speaker',
      description: 'A small Bluetooth speaker for music at home or on the go.',
      price: 39.95,
      category: 'Accessories',
      image: 'images/product-12.webp',
      isAvailable: false,
      discount: 0.00
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getFinalPrice(product: Product): number {
    return product.price * (1 - product.discount);
  }
}


