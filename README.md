# 📚 Bookora

> **Curated books for curious minds.**

🔗 **Live site:** https://hansikareddycheguri-ship-it.github.io/bookora/

Bookora is a modern, responsive online bookstore built using **HTML5**, **CSS3**, and **JavaScript**. It allows users to discover books across multiple genres, search and filter collections, save favorite books, manage a shopping cart using localStorage, and enjoy a clean, intuitive browsing experience.

This project is being built following a structured project-based development approach inspired by industry practices, focusing on clean architecture, responsive design, accessibility, performance, and maintainable code.

---

## 🌟 Features

- 📖 Browse books by category
- 🔍 Live Search
- 🎯 Category Filters
- 📚 Individual Book Details
- ❤️ Wishlist
- 🛒 Shopping Cart
- 💾 localStorage Persistence
- 👤 Login & Signup UI
- 📩 Contact Form with Validation
- 📱 Fully Responsive Design
- ✨ Modern Clean UI

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)
- LocalStorage API
- Git & GitHub

---

## 📂 Project Structure

```
Bookora
│
├── index.html
├── books.html
├── book.html
├── cart.html
├── login.html
├── signup.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css       (design system, header, cards, footer)
│   ├── home.css        (home + about sections)
│   ├── books.css       (catalogue + book detail)
│   ├── cart.css        (cart, summary, order modal)
│   ├── forms.css       (login, signup, contact)
│   └── responsive.css  (tablet + mobile breakpoints)
├── js/
│   ├── data.js         (18 books + categories)
│   ├── main.js         (cart/wishlist storage, cards, navbar, toast)
│   ├── search.js       (search, filter, sort helpers)
│   ├── books.js        (catalogue page + single book page)
│   ├── cart.js         (cart page, coupons, checkout)
│   ├── auth.js         (login + signup validation)
│   └── contact.js      (contact form validation)
├── images/
│   ├── books/          (fallback covers, used if a real cover can't load)
│   ├── hero/
│   └── team/
├── docs/
│
├── README.md
└── .gitignore
```

---

## 🎯 Project Goals

This project focuses on learning and implementing:

- Semantic HTML
- CSS Architecture
- Flexbox
- CSS Grid
- Responsive Web Design
- DOM Manipulation
- JavaScript ES6
- Arrays & Objects
- Dynamic Rendering
- Event Handling
- Form Validation
- Search & Filtering
- localStorage
- Performance Optimization
- Deployment

---

## 🚀 Running Locally

To work on the site on your own computer: the pages use JavaScript to render books, so open them through a local server rather than double-clicking the HTML file:

```bash
python -m http.server 5500
```

Then visit http://localhost:5500. (VS Code's **Live Server** extension works too.)

Book covers are loaded from the [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers) by ISBN.
If a cover can't be loaded (for example when offline), a matching cover from `images/books/` is shown instead.

Try the coupon codes **BOOKORA10** and **READMORE20** on the cart page.

---

## ✅ Project Status

Complete: all pages, styling, responsive layout and JavaScript features are done.
Login/signup are front-end only (no server), so passwords are validated but never stored.

---

## 👩‍💻 Author

**Hansika Reddy Cheguri**

Built as part of my Frontend Development Journey.

---

## ⭐ Future Improvements

- Backend Integration
- User Authentication
- Book Reviews
- AI Book Recommendations
- Order History
- Payment Gateway
- Admin Dashboard