# Implementation Plan: Electronics Website

## Overview

Build a static single-page electronics showcase using HTML, CSS, and vanilla JavaScript. All work targets three files: `index.html`, `style.css`, and `app.js` inside the `electronics-website/` directory.

## Tasks

- [x] 1. Set up project file structure
  - [x] 1.1. Create `index.html` with the HTML skeleton (nav, hero, filter bar, catalog, modal, cart sidebar, toast placeholders)
    _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  - [x] 1.2. Create `style.css` with CSS custom properties for the dark-navy / electric-blue palette, base resets, and typography
    _Requirements: 7.1, 7.2_
  - [x] 1.3. Create `app.js` with the 18-product data array covering all 6 categories
    _Requirements: 2.1, 2.2_

- [x] 2. Navigation bar, hero section, and footer
  - [x] 2.1. Style the navigation bar (logo, search input, cart icon with badge) in `style.css`
    _Requirements: 1.1_
  - [x] 2.2. Style the hero section and implement `scrollToCatalog()` in `app.js`
    _Requirements: 1.2_
  - [x] 2.3. Style the footer with copyright text and placeholder links
    _Requirements: 1.5_

- [x] 3. Filter bar and catalog
  - [x] 3.1. Implement `renderFilters()` in `app.js` — generate category buttons, wire click handlers, highlight active button
    _Requirements: 1.3, 3.1, 3.2, 3.3_
  - [x] 3.2. Implement `renderCatalog(category, query)` in `app.js` — build product cards, show empty-state message when no results
    _Requirements: 1.4, 2.2, 3.4, 4.3_
  - [x] 3.3. Style the catalog grid with responsive breakpoints (3 / 2 / 1 column) and hover lift effect in `style.css`
    _Requirements: 2.3, 2.4_

- [x] 4. Search
  - [x] 4.1. Implement `handleSearch(event)` in `app.js` — update `searchQuery` and re-render catalog on every `input` event
    _Requirements: 4.1, 4.2_

- [x] 5. Product detail modal
  - [x] 5.1. Implement `openModal(product)` and `closeModal()` in `app.js` — populate fields, show/hide overlay, lock/restore body scroll, support Escape key
    _Requirements: 5.1, 5.2, 5.3_
  - [x] 5.2. Style the modal overlay and dialog in `style.css`
    _Requirements: 5.1_

- [x] 6. Shopping cart
  - [x] 6.1. Implement `addToCart(product)`, `removeFromCart(id)`, `renderCart()`, and `updateCartBadge()` in `app.js`
    _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
  - [x] 6.2. Implement `saveCart()` and `loadCart()` using `localStorage` with try/catch guards
    _Requirements: 6.6_
  - [x] 6.3. Implement `toggleCart()`, wire cart icon click, and add overlay backdrop that closes sidebar on click
    _Requirements: 6.2_
  - [x] 6.4. Implement `showToast(message)` in `app.js` and style cart sidebar, backdrop, and toast in `style.css`
    _Requirements: 6.1_

- [ ] 7. Accessibility and polish
  - [-] 7.1. Add responsive media queries for 320 px–2560 px viewport range
    _Requirements: 7.3_
  - [ ] 7.2. Audit color contrast, add `aria-label` to icon buttons, and confirm Escape closes modal
    _Requirements: 7.4, 5.3_

- [ ] 8. Integration checkpoint
  - [~] 8.1. Manually verify filter + search combinations and empty-state messages
    _Requirements: 3.1, 3.2, 3.3, 3.4, 4.1, 4.2, 4.3_
  - [~] 8.2. Manually verify cart add/remove, badge, total, and localStorage persistence across page refresh
    _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_
  - [~] 8.3. Manually verify responsive grid at 320 px, 768 px, and 1280 px
    _Requirements: 2.3, 7.3_

## Notes

- All three source files live in `electronics-website/` at the workspace root.
- Waves 0–2 can be developed file-by-file; wave 3 is a final polish pass; wave 4 is manual QA.
- No build step or HTTP server is required — open `index.html` directly in a browser.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "3.1", "3.2", "3.3"] },
    { "id": 2, "tasks": ["4.1", "5.1", "5.2", "6.1", "6.2", "6.3", "6.4"] },
    { "id": 3, "tasks": ["7.1", "7.2"] },
    { "id": 4, "tasks": ["8.1", "8.2", "8.3"] }
  ]
}
```
