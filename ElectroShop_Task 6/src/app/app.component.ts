import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <nav>
      <a routerLink="/">Home</a>
      <a routerLink="/products">Products</a>
      <a routerLink="/add-product">Add Product</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
