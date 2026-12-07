import { Component, inject } from '@angular/core';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.component.html'
})
export class OrderConfirmationComponent {
  order = inject(CartService).order;
}
