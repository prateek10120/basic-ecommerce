# Security Considerations

## Scope

This project is a front-end demonstration. It does not provide a server, user accounts, payment processing, inventory authority, or secure order submission. Data stored in the browser is controlled by the visitor and must not be treated as trusted business data.

## Browser storage

- Treat values read from `localStorage` as untrusted input. Validate shape, types, and numeric ranges before using them.
- Handle storage being unavailable or full; the interface should still explain the limitation rather than crash.
- Do not store passwords, payment-card data, authentication tokens, or other secrets in browser storage.
- Clear only the application's own cart key; avoid deleting unrelated site data.

## Rendering and input

- Render user-controlled strings as text, not as executable HTML.
- Validate product identifiers against the known catalogue before changing cart contents.
- Clamp quantities to positive integers and reject non-finite prices or totals.
- Avoid embedding credentials or private keys in source files.

## Production requirements

A real store needs server-side validation, authenticated authorization, trusted price and inventory calculations, secure payment-provider integration, HTTPS, abuse protection, and privacy-compliant data retention. Client-side checks improve usability but cannot enforce security.