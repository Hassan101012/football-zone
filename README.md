# FOOTBALL STORE — React Football Sports Clothing Store

A responsive front-end e-commerce project built with React, Vite, React Router, Bootstrap 5, Bootstrap Icons and CSS.

## Features
- Dashboard with product and category summaries
- Home page and featured products
- 15 products across 5 categories
- Product details page with 3 image views per product
- Product search by name
- Category, price and quality filters
- Price sorting (low-to-high and high-to-low)
- Shopping cart: add, remove, change quantity and total
- Cart persistence with Local Storage
- WhatsApp contact/chat and order link
- Responsive desktop, tablet and mobile layout

## Requirements
- Node.js 18 or newer
- npm

## Run the project
1. Extract the `FOOTBALL STORE.zip` file.
2. Open the `FOOTBALL STORE` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Important customization
- Replace the demo WhatsApp number `252610846199` in `src/pages/Contact.jsx`, `src/pages/Cart.jsx`, `src/components/Footer.jsx` and `src/App.jsx` with the seller's real WhatsApp number.
- Product data is in `src/data/products.js`.
- Product images currently load from Unsplash, so an internet connection is needed to display them.
- Prices are demo USD prices and can be edited in `src/data/products.js`.

## Notes
This is a front-end assignment implementation. The dashboard is a catalog summary, not a database-backed admin panel. Cart data is stored in the browser's Local Storage.
