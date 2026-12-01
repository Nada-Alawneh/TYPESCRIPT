# ElectroShop

Run `npm start` or double-click **Start ElectroShop.cmd**.

- **Home** shows the product counts and featured products.
- **Products** lists products with links to details and a Delete button.
- **Add Product** saves a product and returns you to the list.

Each page is in one component file under `src/app`. The shared product data is in `src/app/services/product.service.ts`. Refreshing the browser resets the list to the original products.
