# Design Document

## Overview

The electronics devices website is a single-page static application delivered as one `index.html` file, one `style.css`, and one `app.js`. No build tooling, bundler, or backend is required. All product data lives as a JavaScript array inside `app.js`. The site is opened directly in a browser.

### Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Technology | Vanilla HTML + CSS + JS | Matches the stated stack; no framework overhead |
| Data source | Hardcoded JS array | No server needed for a basic showcase |
| Persistence | `localStorage` | Simple, zero-dependency cart persistence |
| Styling | CSS custom properties + Flexbox/Grid | Full responsiveness without a CSS framework |
| Color scheme | Dark navy (`#0d1b2a`) + electric blue (`#1e90ff`) | Professional, modern look for electronics |

---

## Architecture

```mermaid
graph TD
  HTML[index.html<br/>Structure & markup]
  CSS[style.css<br/>Layout, theme, responsive]
  JS[app.js<br/>Data, state, DOM manipulation]
  LS[(localStorage<br/>cart state)]

  HTML --> CSS
  HTML --> JS
  JS --> LS
```

All logic lives in `app.js`. The HTML file is a static shell; JavaScript renders every dynamic element (product cards, modal, cart sidebar, toast) by creating and inserting DOM nodes. CSS handles all visual styling and transitions.

---

## Components and Interfaces

### 1. Navigation Bar (`<nav>`)

- Left: logo text "⚡ ElectroZone"
- Center: search `<input>` wired to `handleSearch()`
- Right: cart icon button with `<span class="cart-badge">` showing item count

### 2. Hero Section (`<section class="hero">`)

- `<h1>` headline, `<p>` tagline, `<button>` that calls `scrollToCatalog()`

### 3. Filter Bar (`<div class="filter-bar">`)

- Rendered by `renderFilters()` — one button per category plus "All"
- Active button tracked in module-level `activeCategory` variable

### 4. Catalog Grid (`<div class="catalog">`)

- Rendered by `renderCatalog(query, category)` — iterates filtered `products` array
- Each card is built by `createProductCard(product)` returning an `<article>` element

### 5. Product Detail Modal (`<div class="modal">`)

- Hidden by default (`display: none`)
- Populated by `openModal(product)` — sets innerHTML from product data
- Closed by `closeModal()` — also restores `body` scroll

### 6. Cart Sidebar (`<div class="cart-sidebar">`)

- Toggled by `toggleCart()`
- Rendered by `renderCart()` — iterates `cart` array
- Overlay backdrop (`<div class="cart-overlay">`) closes sidebar on click

### 7. Toast Notification (`<div class="toast">`)

- Shown by `showToast(message)` — adds `.visible` class, removes after 2 s

---

## Data Models

```js
// Product object
{
  id: Number,          // unique identifier
  name: String,        // display name
  category: String,    // one of the 6 categories
  price: Number,       // price in INR (integer)
  rating: Number,      // 1.0–5.0 (one decimal)
  image: String,       // emoji used as placeholder icon
  description: String  // 1–2 sentence product description
}

// Cart item (stored in localStorage as JSON)
{
  id: Number,
  name: String,
  price: Number,
  image: String
}
```

### Product Data (18 products, 6 categories)

| Category | Products (3 each) |
|----------|-------------------|
| Phones | Samsung Galaxy S24, Apple iPhone 15, OnePlus 12 |
| Laptops | Dell XPS 15, MacBook Air M2, Lenovo ThinkPad X1 |
| TVs | Sony Bravia 55", LG OLED 65", Samsung QLED 50" |
| Cameras | Canon EOS R50, Sony Alpha ZV-E10, Nikon Z30 |
| Audio | Sony WH-1000XM5, JBL Flip 6, Apple AirPods Pro |
| Gaming | PS5 Console, Xbox Series X, Nintendo Switch OLED |

---

## State Management

All state is module-scoped inside `app.js`:

```
activeCategory : String   // currently selected filter ("All" | category name)
searchQuery    : String   // current search input value
cart           : Array    // array of cart item objects
```

State flow:

1. User interacts (filter click / search type / cart action)
2. Handler updates the relevant state variable
3. Handler calls `renderCatalog()` or `renderCart()` which re-renders the relevant DOM section
4. Cart changes also call `saveCart()` to sync `localStorage`

---

## Page Sections — Render Flow

```mermaid
sequenceDiagram
  participant User
  participant DOM
  participant JS

  User->>DOM: Page load
  JS->>JS: loadCart() from localStorage
  JS->>DOM: renderFilters()
  JS->>DOM: renderCatalog("All", "")
  JS->>DOM: updateCartBadge()

  User->>DOM: Type in search bar
  DOM->>JS: handleSearch(event)
  JS->>JS: searchQuery = input.value
  JS->>DOM: renderCatalog(activeCategory, searchQuery)

  User->>DOM: Click category filter
  DOM->>JS: setCategory(category)
  JS->>JS: activeCategory = category
  JS->>DOM: renderCatalog(activeCategory, searchQuery)

  User->>DOM: Click product card
  DOM->>JS: openModal(product)
  JS->>DOM: populate modal + show overlay

  User->>DOM: Click "Add to Cart"
  DOM->>JS: addToCart(product)
  JS->>JS: cart.push(item); saveCart()
  JS->>DOM: updateCartBadge(); showToast()
```

---

## Error Handling

| Situation | Behavior |
|-----------|----------|
| Search/filter returns 0 results | Render `<p class="empty-msg">No products found.</p>` in catalog |
| Cart is empty | Render `<p class="empty-msg">Your cart is empty.</p>` in sidebar |
| `localStorage` read fails (private mode) | Catch error silently; cart starts empty |
| `localStorage` write fails | Catch error silently; cart still works in-memory for the session |

---

## File Structure

```
electronics-website/
├── index.html      ← page shell, links to CSS and JS
├── style.css       ← all visual styling
└── app.js          ← all data and logic
```

---

## Testing Strategy

Because this is a pure-DOM, side-effect-driven UI with hardcoded data, **example-based manual tests** are more practical than property-based tests.

| Test Area | Approach |
|-----------|----------|
| Filter | Click each category button; verify only matching cards are visible |
| Search | Type partial product names; verify correct cards show/hide |
| Modal | Click a card; verify correct data populates modal |
| Cart add/remove | Add items; verify badge, sidebar list, and total are correct |
| Cart persistence | Add items, refresh page; verify items reappear |
| Responsive layout | Resize browser to 320 px, 768 px, 1280 px; verify grid columns change |
| Empty state | Search for a nonsense string; verify "No products found" appears |
