# ElectroShop Task 8

An Angular electronics store using the same page, module, route, and service structure as Task 7.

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
