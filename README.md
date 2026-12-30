# My Online Store

A responsive e-commerce storefront built with semantic HTML, CSS and vanilla JavaScript.

## Features
- Responsive home page and product catalogue
- Shared cart state across pages using browser localStorage
- Quantity controls, item removal and cart total calculation
- Live cart count in the navigation
- Accessible labels, live status updates and keyboard-friendly buttons
- No build tools or third-party runtime dependencies

## Run locally\n\nOpen `index.html` in a modern browser. The cart is stored locally in that browser.\n\n## Code checks\n\nInstall Node.js 20 or later and run `npm run check` to verify JavaScript syntax. GitHub Actions runs this check on pushes and pull requests.\n\n
Clone or download the repository and open `index.html` in a modern browser. Add products, open the cart, adjust quantities, refresh the page and verify that the cart remains saved.

## Project structure
```
basic-ecommerce/
├── index.html
├── products.html
├── cart.html
├── app.js
├── style.css
└── README.md
```

## Data and limitations
Cart data is stored in the current browser only. This is a frontend demonstration: it does not include accounts, server-side inventory, checkout, payment processing, order storage or secure cross-device synchronization. Product prices are sample values and should not be treated as live offers.

## Future improvements
- Add product categories, sorting and search
- Add automated browser tests
- Connect a backend API and database
- Implement authenticated checkout with a trusted payment provider