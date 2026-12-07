# ElectroShop Task 9

The Task 8 electronics store with a new Product Management dashboard. Both management pages follow the existing Angular module structure and use components with standalone: false.

## Run

With Node.js 26 installed, run these commands from this folder.

```sh
npm ci
npm start
```

Open http://localhost:4200. Run `npm run build` for a production build.

## Pages and API requests

| Page | What it does |
| --- | --- |
| Products | `GET /products?limit=0`. Keeps the electronics categories and shows each product's image, name, brand, category, price, rating, and discount. |
| Categories | `GET /products/category/:category?limit=0` when a category is selected. DummyJSON supplies laptops, smartphones, tablets, and mobile accessories. Headphones and smart watches are included in mobile accessories. The sample catalog has no dedicated monitors, gaming accessories, or cameras category. |
| Product details | `GET /products/:id`. Shows description, prices, stock and available specifications, and lets you add a product to the cart. |
| Special offers | Shows API products that have a positive discount, with both prices and the discount percentage. |
| Cart | Lets you update quantities and remove products. Subtotals and the grand total use the same rounded sale price shown on the product page. |
| Checkout | Validates contact and delivery fields and sends `POST /carts/add` with product IDs, quantities, customer details, and the displayed total. |
| Confirmation | Shows the ID returned by DummyJSON alongside the order details from the current session. |

DummyJSON simulates order submission. Use sample customer information. Refreshing the browser clears the in-memory cart and confirmation. The API returns a demo cart ID and does not persist the order.

[Products API](https://dummyjson.com/docs/products) · [Carts API](https://dummyjson.com/docs/carts)

## Product Management

Open Product Management from the navigation. Its table lists the full API catalog, while Products still shows the electronics catalog.

| Action | Result |
| --- | --- |
| Load dashboard | GET /products?limit=0 loads the image, ID, name, brand, category, price, and stock for each product. |
| Edit Product | GET /products/:id fills the update form with existing values. |
| Update Product | PUT /products/:id sends name, description, price, brand, category, stock, discount, and image URL. The response refreshes the form and the next dashboard view. |
| Delete Product | After confirmation, DELETE /products/:id hides the product and displays a success message. Cancel leaves the table unchanged. |

DummyJSON simulates product changes. The store keeps successful updates and deletions during the current page session, including when navigating between pages. Reloading the browser restores the API catalog.
