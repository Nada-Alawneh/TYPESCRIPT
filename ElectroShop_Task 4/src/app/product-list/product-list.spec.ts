import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule],
      declarations: [ProductListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders every product card and only offers to buy available products', () => {
    const page = fixture.nativeElement as HTMLElement;
    const cards = page.querySelectorAll<HTMLElement>('.product-card');

    expect(cards).toHaveLength(8);
    expect(page.querySelectorAll('.product-card button')).toHaveLength(5);
    expect(cards[0].className).toContain('discount-card');
    expect(cards[0].className).toContain('available-card');
    expect(cards[0].className).toContain('premium-card');
    expect(cards[0].querySelector<HTMLElement>('.price')?.style.color).toBe('red');
    expect(cards[0].querySelector<HTMLElement>('.price')?.style.fontSize).toBe('32px');
    expect(cards[1].querySelector<HTMLElement>('.price')?.style.color).toBe('black');
    expect(cards[2].style.opacity).toBe('0.7');
    expect(cards[2].textContent).toContain('Out of Stock');
  });

  it('updates category and order messages when their values change', async () => {
    const page = fixture.nativeElement as HTMLElement;
    const categories = [
      ['All Products', 'Showing all products.'],
      ['Electronics', 'Showing electronics products.'],
      ['Accessories', 'Showing accessories products.'],
    ];
    const statuses = [
      ['Pending', 'Your order is waiting for confirmation.'],
      ['Processing', 'Your order is being prepared.'],
      ['Shipped', 'Your order has been shipped.'],
      ['Delivered', 'Your order has been delivered.'],
      ['Canceled', 'Unknown Order Status'],
    ];

    for (const [category, message] of categories) {
      const button = Array.from(page.querySelectorAll<HTMLButtonElement>('.categories button'))
        .find((option) => option.textContent === category);
      button!.click();
      await fixture.whenStable();
      expect(page.querySelector('.categories')?.textContent).toContain(message);
      expect(page.querySelectorAll('.product-card')).toHaveLength(8);
    }

    for (const [status, message] of statuses) {
      const statusFixture = TestBed.createComponent(ProductListComponent);
      statusFixture.componentInstance.orderStatus = status;
      await statusFixture.whenStable();
      const statusPage = statusFixture.nativeElement as HTMLElement;
      expect(statusPage.querySelector('.order-status')?.textContent).toContain(message);
    }
  });
});
