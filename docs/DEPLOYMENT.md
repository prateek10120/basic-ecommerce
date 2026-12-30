# Deployment Guide

## Requirements

The project is a static HTML, CSS, and JavaScript storefront. It does not require a bundler or server-side runtime. Serve the repository root as the site root so relative links and assets resolve correctly.

## Deploy

1. Push the intended version to the repository's default branch.
2. Configure a static host to publish the repository root (or the provider's equivalent public directory).
3. Confirm that `index.html` is the entry page and that `app.js` and `style.css` are reachable at their referenced paths.
4. Use the host's HTTPS option when available.

## Smoke test

- Open the home page in a private browsing session.
- Navigate to the product catalogue and cart.
- Search for a product and try each sort option.
- Add an item, change its quantity, reload, and verify the cart persists when browser storage is available.
- Clear the cart and confirm the empty state is shown.
- Check the browser console and network panel for missing files or uncaught errors.

## Rollback

If a deployment introduces a regression, restore the last known-good commit through the hosting provider's deployment history or redeploy that commit. Re-run the smoke test after rollback.