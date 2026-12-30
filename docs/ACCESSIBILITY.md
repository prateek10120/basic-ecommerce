# Accessibility Notes

This storefront is a small browser-based demo. These notes describe the accessibility behavior expected during manual review and the improvements to preserve as the interface evolves.

## Interaction

- Use native links for navigation and buttons for actions; do not make a clickable `div` the only way to activate a control.
- Every search, sort, quantity, and cart control should have a visible or programmatic label.
- All controls must be reachable using Tab and Shift+Tab, and activated with Enter or Space according to their native semantics.
- Keep a visible keyboard focus indicator. Never remove the outline without providing an equally clear replacement.

## Dynamic feedback

- Announce cart updates and validation feedback through a polite live region where practical.
- Do not communicate errors or stock states using color alone.
- When an action changes the cart, keep the user on the current page and provide a concise status message.

## Visual review

- Check text contrast, zoom to 200%, and narrow mobile widths.
- Confirm content remains readable without horizontal scrolling at common phone widths.
- Give meaningful images descriptive alternative text; use empty alternative text for purely decorative images.

## Manual checklist

1. Complete product search and add-to-cart using only the keyboard.
2. Change quantity and remove an item without a mouse.
3. Confirm focus remains visible after each action.
4. Test at 200% zoom and on a narrow viewport.
5. Verify empty-cart and invalid-input messages are understandable without relying on color.