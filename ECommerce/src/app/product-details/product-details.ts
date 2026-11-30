import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { products } from '../products-data';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  route = inject(ActivatedRoute);
  id = Number(this.route.snapshot.paramMap.get('id'));
  product = products.find(item => item.id === this.id);
}
