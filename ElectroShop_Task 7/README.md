# ElectroShop Task 7

Angular project with AppModule and standalone: false components.

## Run locally

Run these commands from the project folder.

```powershell
npm install
npm start
```

Open http://localhost:4200 in your browser.

## Start reading here

- src/app/models/product.model.ts defines the shape of one product.
- src/app/services/product.service.ts stores the products and calculates the final price.
- src/app/app-routing.module.ts assigns a component to each URL.
- Each page has a .ts file for data and an .html file for the template.

## Check the discount example

Open /products/1. The original price is JOD 1,000.00, the discount is 20%, and the final price is JOD 800.00. The service stores 20% as 0.20.

