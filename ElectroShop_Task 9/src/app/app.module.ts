import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home.component';
import { ProductsComponent } from './products.component';
import { CategoriesComponent } from './categories.component';
import { ProductDetailsComponent } from './product-details.component';
import { NotFoundComponent } from './not-found.component';
import { CartComponent } from './cart.component';
import { CheckoutComponent } from './checkout.component';
import { OrderConfirmationComponent } from './order-confirmation.component';

import { ProductManagementComponent } from './product-management.component';
import { UpdateProductComponent } from './update-product.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProductsComponent,
    CategoriesComponent,
    ProductDetailsComponent,
    NotFoundComponent,
    CartComponent,
    CheckoutComponent,
    OrderConfirmationComponent,
    ProductManagementComponent,
    UpdateProductComponent
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule {}
