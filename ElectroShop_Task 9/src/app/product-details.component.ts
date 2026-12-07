import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from './models/product.model';
import { CartService } from './services/cart.service';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private cart = inject(CartService);
  productService = inject(ProductService);

  product = signal<Product | undefined>(undefined);
  status = signal('Loading product...');
  cartMessage = '';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.productService.getProduct(id).subscribe({
      next: product => {
        if (product && this.productService.isElectronics(product)) {
          this.product.set(product);
        } else {
          this.status.set('This product is outside the electronics catalog.');
        }
      },
      error: () => this.status.set('Could not load this product. Check the link or try again.')
    });
  }

  addToCart(product: Product) {
    if (this.cart.submitting) {
      this.cartMessage = 'An order is being submitted.';
      return;
    }
    if (this.cart.add(product)) {
      this.cartMessage = 'Added to your cart.';
    } else {
      this.cartMessage = 'The cart already contains all available units.';
    }
  }
}
