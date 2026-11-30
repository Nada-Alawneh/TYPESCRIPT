import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  categories: string[] = [];
  loading = signal(true);

  ngOnInit() {
    setTimeout(() => {
      this.categories = ['Accessories', 'Computers', 'Phones'];
      this.loading.set(false);
    }, 500);
  }
}