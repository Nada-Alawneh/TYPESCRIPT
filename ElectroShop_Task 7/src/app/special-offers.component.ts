import { Component, inject } from '@angular/core';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.component.html'
})
export class SpecialOffersComponent {
  productService = inject(ProductService);
  offers = this.productService.getProducts().filter(product => product.discount > 0);
}

