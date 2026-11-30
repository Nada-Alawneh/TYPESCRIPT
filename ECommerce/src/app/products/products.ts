import { Component } from '@angular/core';
import { products } from '../products-data';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
products = products;

}
