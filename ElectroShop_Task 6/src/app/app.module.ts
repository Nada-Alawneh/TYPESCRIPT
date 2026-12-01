import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './home.component';
import { ProductsComponent } from './products.component';
import { ProductDetailsComponent } from './product-details.component';
import { AddProductComponent } from './add-product.component';

@NgModule({
  declarations: [
    AppComponent, HomeComponent, ProductsComponent, ProductDetailsComponent, AddProductComponent
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
