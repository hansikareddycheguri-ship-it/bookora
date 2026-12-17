/* =====================================================
   Bookora — shared helpers (every page loads this)
   - cart & wishlist storage (localStorage)
   - book card rendering
   - navbar (mobile menu, active link, cart badge, user)
   - toast messages, newsletter form, home page sections
===================================================== */

const STORAGE = {
    cart: "bookora-cart",
    wishlist: "bookora-wishlist",
    user: "bookora-user"
};

const formatPrice = n => "₹" + Number(n).toLocaleString("en-IN");

function readStore(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStore(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/* ---------------- Cart ---------------- */

const Cart = {
    items() {
        // [{ id, qty }]
        return readStore(STORAGE.cart, []).filter(item => getBookById(item.id));
    },
    save(items) {
        writeStore(STORAGE.cart, items);
        updateCartBadge();
    },
    add(id, qty = 1) {
        const items = Cart.items();
        const existing = items.find(i => i.id === Number(id));
        if (existing) {
            existing.qty = Math.min(existing.qty + qty, 10);
        } else {
            items.push({ id: Number(id), qty: Math.min(qty, 10) });
        }
        Cart.save(items);
    },
    setQty(id, qty) {
        const items = Cart.items();
        const item = items.find(i => i.id === Number(id));
        if (item) {
            item.qty = Math.max(1, Math.min(10, qty));
            Cart.save(items);
        }
    },
    remove(id) {
        Cart.save(Cart.items().filter(i => i.id !== Number(id)));
    },
    clear() {
        Cart.save([]);
    },
    count() {
        return Cart.items().reduce((sum, i) => sum + i.qty, 0);
    }
};

/* ---------------- Wishlist ---------------- */

const Wishlist = {
    ids() {
        return readStore(STORAGE.wishlist, []);
    },
    has(id) {
        return Wishlist.ids().includes(Number(id));
    },
    toggle(id) {
        id = Number(id);
        const ids = Wishlist.ids();
        const next = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
        writeStore(STORAGE.wishlist, next);
        return next.includes(id);
    }
};

/* ---------------- Toast ---------------- */

function showToast(message, type = "success") {
    let toast = document.querySelector(".toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.dataset.type = type;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------------- Book cards ---------------- */

function stars(rating) {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(5 - full);
}

// Image tag that tries the real cover first, then the local fallback.
function coverImg(book, size = "M", extraAttrs = "") {
    return `<img src="${coverUrl(book, size)}"
        alt="${book.title} book cover"
        loading="lazy"
        ${extraAttrs}
        onerror="this.onerror=null;this.src='${localCover(book)}'">`;
}

function bookCard(book) {
    const liked = Wishlist.has(book.id);
    const off = Math.round((1 - book.price / book.oldPrice) * 100);
    return `
    <article class="book-card">
        <a href="book.html?id=${book.id}" class="book-cover">
            ${coverImg(book)}
            <span class="badge">${off}% off</span>
        </a>
        <button class="wishlist-btn ${liked ? "active" : ""}"
            data-wishlist="${book.id}"
            aria-label="${liked ? "Remove from" : "Add to"} wishlist"
            aria-pressed="${liked}">${liked ? "♥" : "♡"}</button>
        <div class="book-body">
            <span class="book-category">${CATEGORIES[book.category]}</span>
            <h3><a href="book.html?id=${book.id}">${book.title}</a></h3>
            <p class="author">${book.author}</p>
            <p class="rating"><span class="stars">${stars(book.rating)}</span> ${book.rating} <small>(${book.reviews.toLocaleString("en-IN")})</small></p>
            <p class="price">${formatPrice(book.price)} <s>${formatPrice(book.oldPrice)}</s></p>
            <button class="btn-primary add-to-cart" data-add="${book.id}">Add to Cart</button>
        </div>
    </article>`;
}

function renderBooks(container, books) {
    if (!container) return;
    container.innerHTML = books.map(bookCard).join("");
}

// One click handler for every "Add to cart" and wishlist button on any page.
document.addEventListener("click", event => {
    const addBtn = event.target.closest("[data-add]");
    if (addBtn) {
        const book = getBookById(addBtn.dataset.add);
        Cart.add(book.id, 1);
        showToast(`“${book.title}” added to cart`);
        addBtn.textContent = "Added ✓";
        setTimeout(() => (addBtn.textContent = "Add to Cart"), 1400);
        return;
    }

    const wishBtn = event.target.closest("[data-wishlist]");
    if (wishBtn) {
        const book = getBookById(wishBtn.dataset.wishlist);
        const liked = Wishlist.toggle(book.id);
        wishBtn.classList.toggle("active", liked);
        wishBtn.textContent = liked ? "♥" : "♡";
        wishBtn.setAttribute("aria-pressed", liked);
        wishBtn.setAttribute("aria-label", `${liked ? "Remove from" : "Add to"} wishlist`);
        showToast(liked ? `Saved “${book.title}” to wishlist` : `Removed “${book.title}” from wishlist`, liked ? "success" : "info");
        document.dispatchEvent(new CustomEvent("wishlist:change"));
    }
});

/* ---------------- Navbar ---------------- */

function updateCartBadge() {
    const count = Cart.count();
    document.querySelectorAll(".cart-count").forEach(el => {
        el.textContent = count;
        el.hidden = count === 0;
    });
}

function initNavbar() {
    // highlight the current page
    const page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
        if (link.getAttribute("href") === page) link.classList.add("active");
    });

    // mobile menu
    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    if (toggle && links) {
        toggle.addEventListener("click", () => {
            const open = links.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open);
            toggle.textContent = open ? "✕" : "☰";
        });
    }

    // logged-in user
    const user = readStore(STORAGE.user, null);
    const loginLink = document.querySelector(".nav-login");
    if (user && loginLink) {
        loginLink.textContent = `Logout (${user.name.split(" ")[0]})`;
        loginLink.href = "#";
        loginLink.addEventListener("click", e => {
            e.preventDefault();
            localStorage.removeItem(STORAGE.user);
            showToast("You have been logged out", "info");
            setTimeout(() => location.reload(), 800);
        });
    }

    updateCartBadge();
}

/* ---------------- Newsletter ---------------- */

function initNewsletter() {
    const form = document.querySelector(".newsletter-form");
    if (!form) return;
    form.addEventListener("submit", e => {
        e.preventDefault();
        const input = form.querySelector("input");
        if (!/^\S+@\S+\.\S+$/.test(input.value.trim())) {
            showToast("Please enter a valid email address", "error");
            return;
        }
        form.reset();
        showToast("Thanks for subscribing! 📬");
    });
}

/* ---------------- Home page ---------------- */

function initHome() {
    renderBooks(document.getElementById("featured-books"), BOOKS.filter(b => b.featured));

    const bestsellers = [...BOOKS]
        .filter(b => !b.featured)
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, 4);
    renderBooks(document.getElementById("bestseller-books"), bestsellers);

    // book counts on category cards
    document.querySelectorAll("[data-category-count]").forEach(el => {
        const n = BOOKS.filter(b => b.category === el.dataset.categoryCount).length;
        el.textContent = `${n} book${n === 1 ? "" : "s"}`;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initNewsletter();
    if (document.body.dataset.page === "home") initHome();

    const year = document.querySelector(".year");
    if (year) year.textContent = new Date().getFullYear();
});
