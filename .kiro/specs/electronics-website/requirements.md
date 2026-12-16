# Requirements Document

## Introduction

This document defines the requirements for a basic electronics devices website built with HTML and JavaScript. The site serves as a product showcase and catalog where visitors can browse electronics across multiple categories, view product details, search and filter the catalog, and add items to a shopping cart. No backend or server-side processing is required; all behavior runs in the browser.

## Glossary

| Term | Definition |
|------|-----------|
| **Site** | The electronics devices website delivered as static HTML/JS/CSS files |
| **Product Card** | A UI element displaying a product's image, name, category, price, and rating |
| **Catalog** | The full collection of product cards shown on the main page |
| **Category** | A named group of electronics (e.g. Phones, Laptops, TVs, Cameras, Audio, Gaming) |
| **Filter Bar** | The UI control that lets the user narrow the catalog by category |
| **Search Bar** | The text input that lets the user find products by name or keyword |
| **Cart** | A temporary in-memory list of products the user intends to purchase |
| **Cart Badge** | A numeric counter displayed on the cart icon showing the number of items currently in the Cart |
| **Hero Section** | The prominent banner at the top of the home page |
| **Product Detail Modal** | An overlay dialog showing full product information when a Product Card is clicked |
| **Toast Notification** | A brief on-screen message confirming a user action |

---

## Requirements

### Requirement 1: Home Page Layout

**User Story:** As a visitor, I want a visually appealing home page so that I can immediately understand what the site sells and start exploring.

#### Acceptance Criteria

1.1 THE Site SHALL display a navigation bar at the top of every page containing the site logo, a Search Bar, and a Cart icon with a Cart Badge.

1.2 THE Site SHALL display a Hero Section below the navigation bar featuring a headline, a short tagline, and a call-to-action button that scrolls the user to the Catalog.

1.3 THE Site SHALL display a Filter Bar below the Hero Section containing buttons for "All" and each Category.

1.4 THE Site SHALL display the Catalog below the Filter Bar as a responsive grid of Product Cards.

1.5 THE Site SHALL display a footer containing copyright text and links to placeholder pages (About, Contact, Privacy Policy).

---

### Requirement 2: Product Catalog

**User Story:** As a visitor, I want to browse a catalog of electronics so that I can discover products that interest me.

#### Acceptance Criteria

2.1 THE Site SHALL populate the Catalog with at least 18 products spread across a minimum of 6 Categories (Phones, Laptops, TVs, Cameras, Audio, Gaming).

2.2 THE Site SHALL render each product as a Product Card displaying the product image (placeholder or icon), name, category label, star rating (1–5), and price in Indian Rupees (₹).

2.3 THE Site SHALL display product cards in a grid that shows at least 3 columns on desktop (≥1024 px), 2 columns on tablet (600–1023 px), and 1 column on mobile (< 600 px).

2.4 WHEN the user hovers over a Product Card, THE Site SHALL apply a visible lift/shadow effect to indicate interactivity.

---

### Requirement 3: Category Filtering

**User Story:** As a visitor, I want to filter products by category so that I only see the type of electronics I am interested in.

#### Acceptance Criteria

3.1 WHEN the user clicks a Category button in the Filter Bar, THE Site SHALL show only Product Cards belonging to that Category and hide all others without reloading the page.

3.2 WHEN the user clicks the "All" button, THE Site SHALL show all Product Cards in the Catalog.

3.3 THE Site SHALL highlight the currently active Category button to distinguish it from inactive buttons.

3.4 IF no products exist for a selected Category, THEN THE Site SHALL display a "No products found" message in the Catalog area.

---

### Requirement 4: Search

**User Story:** As a visitor, I want to search for products by name so that I can quickly find a specific device.

#### Acceptance Criteria

4.1 WHEN the user types in the Search Bar, THE Site SHALL filter the Catalog in real time to show only Product Cards whose name or category contains the entered text (case-insensitive).

4.2 WHEN the Search Bar is cleared, THE Site SHALL restore the Catalog to the state determined by the currently active Category filter.

4.3 IF the search query matches no products, THEN THE Site SHALL display a "No products found" message in the Catalog area.

---

### Requirement 5: Product Detail Modal

**User Story:** As a visitor, I want to view detailed information about a product so that I can make an informed decision before adding it to my cart.

#### Acceptance Criteria

5.1 WHEN the user clicks a Product Card, THE Site SHALL open a Product Detail Modal displaying the product image, name, category, full description, star rating, price, and an "Add to Cart" button.

5.2 WHEN the Product Detail Modal is open, THE Site SHALL prevent scrolling of the background page.

5.3 WHEN the user clicks the close button or clicks outside the modal, THE Site SHALL close the Product Detail Modal and restore background scrolling.

---

### Requirement 6: Shopping Cart

**User Story:** As a visitor, I want to add products to a cart and review my selection so that I can keep track of items I want to buy.

#### Acceptance Criteria

6.1 WHEN the user clicks "Add to Cart" in the Product Detail Modal, THE Site SHALL add the product to the Cart, increment the Cart Badge by 1, and display a Toast Notification confirming the addition.

6.2 WHEN the user clicks the Cart icon, THE Site SHALL open a Cart sidebar listing all added products with their names, prices, and a remove button per item.

6.3 THE Site SHALL display the Cart total price as the sum of all items currently in the Cart.

6.4 WHEN the user clicks the remove button for a Cart item, THE Site SHALL remove that item from the Cart, decrement the Cart Badge, and recalculate the total.

6.5 IF the Cart is empty, THEN THE Site SHALL display an "Your cart is empty" message inside the Cart sidebar.

6.6 THE Site SHALL persist the Cart contents in the browser's localStorage so that items survive a page refresh.

---

### Requirement 7: Visual Design

**User Story:** As a visitor, I want the site to look modern and professional so that I trust it as a credible electronics retailer.

#### Acceptance Criteria

7.1 THE Site SHALL use a dark navy and electric-blue color scheme as its primary palette with white text on dark backgrounds.

7.2 THE Site SHALL use a consistent sans-serif font family throughout all pages.

7.3 THE Site SHALL be fully responsive and usable on screen widths from 320 px to 2560 px.

7.4 THE Site SHALL meet WCAG 2.1 AA color-contrast requirements for all body text and interactive controls.
