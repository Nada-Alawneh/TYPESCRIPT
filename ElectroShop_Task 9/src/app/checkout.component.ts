import { Component, inject, signal } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Customer } from './models/order.model';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  private router = inject(Router);
  cart = inject(CartService);

  customer: Customer = { name: '', email: '', phone: '', address: '' };
  error = signal('');

  placeOrder(form: NgForm) {
    if (!form.valid || !this.cart.items.length || this.cart.submitting) {
      return;
    }
    const customer = {
      name: this.customer.name.trim(),
      email: this.customer.email.trim(),
      phone: this.customer.phone.trim(),
      address: this.customer.address.trim()
    };
    if (!customer.name || !customer.phone || !customer.address) {
      this.error.set('Enter a name, phone number, and delivery address.');
      return;
    }

    const items = this.cart.items.map(item => ({ ...item }));
    const total = this.cart.total();
    this.error.set('');
    this.cart.submitting = true;

    this.cart.submit(customer, items, total).subscribe({
      next: response => {
        this.cart.order = { id: response.id, customer, items, total };
        this.cart.items = [];
        this.cart.submitting = false;
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.cart.submitting = false;
        this.error.set('Could not submit the order. Your cart is still available. Please try again.');
      }
    });
  }
}
