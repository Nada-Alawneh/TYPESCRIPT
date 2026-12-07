import { Component, inject, signal } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Product } from './models/product.model';
import { ProductChanges } from './models/product-changes.model';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-update-product',
  standalone: false,
  templateUrl: './update-product.component.html'
})
export class UpdateProductComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product = signal<Product | undefined>(undefined);
  status = signal('Loading product...');
  message = signal('');
  error = signal('');
  saving = signal(false);
  changes?: ProductChanges;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.productService.getProduct(id).subscribe({
      next: product => {
        if (product) {
          this.showProduct(product);
        } else {
          this.status.set('This product has been deleted.');
        }
      },
      error: () => this.status.set('Could not load the product. Check the link or try again.')
    });
  }

  updateProduct(form: NgForm) {
    const product = this.product();
    const changes = this.changes;
    if (!form.valid || !product || !changes || this.saving()) {
      return;
    }

    const values = {
      ...changes,
      title: changes.title.trim(),
      description: changes.description.trim(),
      brand: changes.brand.trim(),
      category: changes.category.trim().toLowerCase(),
      thumbnail: changes.thumbnail.trim()
    };
    this.message.set('');
    this.error.set('');
    if (!values.title || !values.description || !values.category) {
      this.error.set('Enter a name, description, and category.');
      return;
    }
    if (!Number.isInteger(values.stock)) {
      this.error.set('Stock quantity must be a whole number.');
      return;
    }

    this.saving.set(true);
    this.productService.updateProduct(product, values).subscribe({
      next: updatedProduct => {
        this.showProduct(updatedProduct);
        this.message.set('Product updated successfully.');
        this.saving.set(false);
      },
      error: () => {
        this.error.set('Could not update the product. Your edits are still available.');
        this.saving.set(false);
      }
    });
  }

  private showProduct(product: Product) {
    this.changes = {
      title: product.title,
      description: product.description,
      price: product.price,
      brand: product.brand || '',
      category: product.category,
      stock: product.stock ?? 0,
      discountPercentage: product.discountPercentage ?? 0,
      thumbnail: product.thumbnail
    };
    this.product.set(product);
  }
}
