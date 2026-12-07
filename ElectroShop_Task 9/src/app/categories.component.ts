import { Component, inject } from '@angular/core';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html'
})
export class CategoriesComponent {
  categories = inject(ProductService).categories;
}
