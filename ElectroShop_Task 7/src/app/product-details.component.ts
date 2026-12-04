import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  productService = inject(ProductService);

  get product() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.productService.getProductById(id);
  }
}

