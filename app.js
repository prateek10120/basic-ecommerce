"use strict";

const CART_KEY = "my-online-store-cart";

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(value) ? value.filter(item =>
      item && typeof item.name === "string" &&
      Number.isFinite(item.price) && Number.isInteger(item.quantity) &&
      item.quantity > 0
    ) : [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);
}

function updateCartCount() {
  const count = readCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(node => {
    node.textContent = String(count);
  });
}

function addToCart(name, price) {
  if (!name || !Number.isFinite(price) || price <= 0) return;
  const cart = readCart();
  const existing = cart.find(item => item.name === name);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, quantity: 1 });
  try {
    writeCart(cart);
  } catch {
    const status = document.querySelector("#cart-status");
    if (status) status.textContent = "Unable to save your cart. Check browser storage space.";
    return;
  }
  updateCartCount();
  const status = document.querySelector("#cart-status");
  if (status) status.textContent = `${name} added to your cart.`;
}

function renderCart() {
  const target = document.querySelector("#cart-items");
  if (!target) return;
  const cart = readCart();
  const totalNode = document.querySelector("#cart-total");
  const emptyNode = document.querySelector("#cart-empty");
  target.innerHTML = "";

  if (emptyNode) emptyNode.hidden = cart.length > 0;
  cart.forEach(item => {
    const row = document.createElement("article");
    row.className = "cart-item";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.name;
    const price = document.createElement("p");
    price.textContent = `${formatPrice(item.price)} each`;
    details.append(title, price);

    const quantity = document.createElement("div");
    quantity.className = "quantity-controls";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Remove one ${item.name}`);
    minus.addEventListener("click", () => changeQuantity(item.name, -1));
    const count = document.createElement("span");
    count.textContent = String(item.quantity);
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Add one ${item.name}`);
    plus.addEventListener("click", () => changeQuantity(item.name, 1));
    quantity.append(minus, count, plus);

    const subtotal = document.createElement("strong");
    subtotal.textContent = formatPrice(item.price * item.quantity);
    row.append(details, quantity, subtotal);
    target.append(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (totalNode) totalNode.textContent = formatPrice(total);
  updateCartCount();
}

function changeQuantity(name, delta) {
  const cart = readCart();
  const item = cart.find(entry => entry.name === name);
  if (!item) return;
  item.quantity += delta;
  try {
    writeCart(cart.filter(entry => entry.quantity > 0));
  } catch {
    const status = document.querySelector("#cart-status");
    if (status) status.textContent = "Unable to update the cart. Check browser storage space.";
    return;
  }
  renderCart();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-product][data-price]");
  if (!button) return;
  addToCart(button.dataset.product, Number(button.dataset.price));
  const original = button.textContent;
  button.textContent = "Added ✓";
  window.setTimeout(() => { button.textContent = original; }, 800);
});

document.querySelector("#clear-cart")?.addEventListener("click", () => {
  writeCart([]);
  renderCart();
});

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});


const productSearch = document.querySelector("#product-search");
const productSort = document.querySelector("#product-sort");

function updateCatalogue() {
  const query = productSearch?.value.trim().toLowerCase() || "";
  const cards = [...document.querySelectorAll(".products .product")];
  cards.forEach(card => {
    const name = card.querySelector("h3")?.textContent.trim() || "";
    card.hidden = !name.toLowerCase().includes(query);
  });
  const visible = cards.filter(card => !card.hidden);
  if (productSort?.value !== "default") {
    const [field, direction] = productSort.value.split("-");
    visible.sort((left, right) => {
      const comparison = field === "price"
        ? Number(left.querySelector("[data-price], button[data-price]")?.dataset.price) -
          Number(right.querySelector("[data-price], button[data-price]")?.dataset.price)
        : left.querySelector("h3").textContent.localeCompare(right.querySelector("h3").textContent);
      return direction === "desc" ? -comparison : comparison;
    });
    const container = document.querySelector(".products");
    visible.forEach(card => container.append(card));
  }
  let empty = document.querySelector("#no-products");
  if (!empty) {
    empty = document.createElement("p");
    empty.id = "no-products";
    empty.className = "empty-cart";
    empty.textContent = "No products match your search.";
    document.querySelector(".products")?.after(empty);
  }
  empty.hidden = visible.length > 0;
}

productSearch?.addEventListener("input", updateCatalogue);
productSort?.addEventListener("change", updateCatalogue);
