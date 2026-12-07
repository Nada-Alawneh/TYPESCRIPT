import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { ProductsComponent } from './products.component';
import { CategoriesComponent } from './categories.component';
import { ProductDetailsComponent } from './product-details.component';
import { NotFoundComponent } from './not-found.component';
import { CartComponent } from './cart.component';
import { CheckoutComponent } from './checkout.component';
import { OrderConfirmationComponent } from './order-confirmation.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'categories/:category', component: ProductsComponent },
  { path: 'special-offers', component: ProductsComponent, data: { offers: true } },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
