import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  template: `
    <h1>Add Product</h1>

    <form ngNoForm #form (submit)="addProduct($event, form)">
      <label>Product Name
        <input type="text" name="name" required>
      </label>

      <label>Description
        <textarea name="description" required></textarea>
      </label>

      <label>Price
        <input type="number" name="price" step="0.01" required>
      </label>

      <label>Category
        <input type="text" name="category" required>
      </label>

      <label>Image URL
        <input type="text" name="image" required>
      </label>

      <label>
        <input type="checkbox" name="isAvailable"> Available
      </label>

      <label>Discount
        <input type="number" name="discount" value="0" required>
      </label>

      <button type="submit">Add Product</button>
    </form>
  `
})
export class AddProductComponent {
  private productService = inject(ProductService);
  private router = inject(Router);

  addProduct(event: Event, form: HTMLFormElement): void {
    event.preventDefault();

    const data = new FormData(form);

    const product: Product = {
      id: this.productService.getNextId(),
      name: String(data.get('name')),
      description: String(data.get('description')),
      price: Number(data.get('price')),
      category: String(data.get('category')),
      image: String(data.get('image')),
      isAvailable: data.has('isAvailable'),
      discount: Number(data.get('discount'))
    };

    this.productService.addProduct(product);
    this.router.navigate(['/products']);
  }
}