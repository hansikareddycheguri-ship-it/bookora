/* =====================================================
   Bookora — catalogue page (books.html)
   and single book page (book.html)
===================================================== */

/* ---------------- Catalogue ---------------- */

function initCatalog() {
    const grid = document.getElementById("books-container");
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort");
    const countEl = document.getElementById("results-count");
    const emptyEl = document.getElementById("no-results");
    const chips = document.querySelectorAll(".chip");

    // Read starting filters from the URL, e.g. books.html?category=finance&q=money
    const params = new URLSearchParams(location.search);
    if (CATEGORIES[params.get("category")]) categorySelect.value = params.get("category");
    if (params.get("q")) searchInput.value = params.get("q");

    function update() {
        const state = {
            query: searchInput.value,
            category: categorySelect.value,
            sort: sortSelect.value
        };
        const results = filterBooks(BOOKS, state);

        renderBooks(grid, results);
        emptyEl.hidden = results.length > 0;
        countEl.textContent = `Showing ${results.length} of ${BOOKS.length} books` +
            (state.category !== "all" ? ` in ${CATEGORIES[state.category]}` : "");

        chips.forEach(chip => chip.classList.toggle("active", chip.dataset.category === state.category));

        // keep the URL shareable without reloading
        const next = new URLSearchParams();
        if (state.category !== "all") next.set("category", state.category);
        if (state.query.trim()) next.set("q", state.query.trim());
        history.replaceState(null, "", next.toString() ? `?${next}` : location.pathname);
    }

    searchInput.addEventListener("input", debounce(update));
    categorySelect.addEventListener("change", update);
    sortSelect.addEventListener("change", update);

    chips.forEach(chip => chip.addEventListener("click", () => {
        categorySelect.value = chip.dataset.category;
        update();
    }));

    document.getElementById("clear-filters").addEventListener("click", () => {
        searchInput.value = "";
        categorySelect.value = "all";
        sortSelect.value = "popular";
        update();
        searchInput.focus();
    });

    update();
}

/* ---------------- Single book ---------------- */

const SAMPLE_REVIEWS = [
    { title: "Absolutely worth it", name: "Rahul S.", stars: 5, date: "15 Mar 2026",
      text: "One of those books I keep coming back to. Clear, engaging and genuinely useful." },
    { title: "A must-read", name: "Priya M.", stars: 5, date: "2 Apr 2026",
      text: "Couldn't put it down. Beautifully written and deeply moving — recommended to everyone." },
    { title: "Great, with a few slow parts", name: "Arjun P.", stars: 4, date: "21 May 2026",
      text: "Loved most of it. A couple of chapters dragged, but the ideas stayed with me for weeks." }
];

function initBookPage() {
    const params = new URLSearchParams(location.search);
    const book = getBookById(params.get("id")) || BOOKS[0];
    const detail = document.getElementById("book-detail");
    const off = Math.round((1 - book.price / book.oldPrice) * 100);

    document.title = `${book.title} by ${book.author} | Bookora`;
    document.getElementById("crumb-title").textContent = book.title;

    detail.innerHTML = `
        <div class="book-image">
            ${coverImg(book, "L", 'loading="eager"')}
        </div>

        <div class="book-info">
            <span class="book-category">${CATEGORIES[book.category]}</span>
            <h1>${book.title}</h1>
            <p class="author">by <strong>${book.author}</strong></p>
            <p class="rating"><span class="stars">${stars(book.rating)}</span>
                ${book.rating} out of 5 <small>(${book.reviews.toLocaleString("en-IN")} reviews)</small></p>

            <p class="price">${formatPrice(book.price)} <s>${formatPrice(book.oldPrice)}</s>
                <span class="off">${off}% off</span></p>

            <p class="description">${book.description}</p>

            <h3>Book Details</h3>
            <dl class="book-details">
                <dt>Publisher</dt><dd>${book.publisher}</dd>
                <dt>First published</dt><dd>${book.year}</dd>
                <dt>Language</dt><dd>English</dd>
                <dt>Pages</dt><dd>${book.pages}</dd>
                <dt>ISBN</dt><dd>${book.isbn}</dd>
                <dt>Format</dt><dd>Paperback</dd>
            </dl>

            <div class="purchase-actions">
                <label for="quantity">Quantity</label>
                <input type="number" id="quantity" value="1" min="1" max="10">
                <button type="button" class="btn-primary" id="add-detail">Add to Cart</button>
                <button type="button" class="btn-secondary" id="buy-now">Buy Now</button>
                <button type="button" class="wishlist-toggle" id="wish-detail"></button>
            </div>

            <div class="perks">
                <span>🚚 Free delivery over ₹499</span>
                <span>↩️ 7-day returns</span>
                <span>🔒 Secure checkout</span>
            </div>
        </div>`;

    const qtyInput = document.getElementById("quantity");
    const getQty = () => Math.max(1, Math.min(10, parseInt(qtyInput.value, 10) || 1));

    document.getElementById("add-detail").addEventListener("click", () => {
        Cart.add(book.id, getQty());
        showToast(`${getQty()} × “${book.title}” added to cart`);
    });

    document.getElementById("buy-now").addEventListener("click", () => {
        Cart.add(book.id, getQty());
        location.href = "cart.html";
    });

    const wishBtn = document.getElementById("wish-detail");
    const paintWish = () => {
        const liked = Wishlist.has(book.id);
        wishBtn.textContent = liked ? "♥ Saved" : "♡ Wishlist";
        wishBtn.classList.toggle("active", liked);
        wishBtn.setAttribute("aria-pressed", liked);
    };
    wishBtn.addEventListener("click", () => {
        const liked = Wishlist.toggle(book.id);
        paintWish();
        showToast(liked ? "Saved to wishlist" : "Removed from wishlist", liked ? "success" : "info");
    });
    paintWish();

    document.getElementById("reviews-list").innerHTML = SAMPLE_REVIEWS.map(r => `
        <article class="review">
            <h4>${r.title}</h4>
            <p class="reviewer">By <strong>${r.name}</strong> · <span class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span> · ${r.date}</p>
            <p>${r.text}</p>
        </article>`).join("");

    // related: same category first, then fill with top-rated
    const related = BOOKS.filter(b => b.id !== book.id && b.category === book.category);
    const others = BOOKS.filter(b => b.id !== book.id && b.category !== book.category)
        .sort((a, b) => b.rating - a.rating);
    renderBooks(document.getElementById("related-books"), [...related, ...others].slice(0, 4));
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.body.dataset.page === "books") initCatalog();
    if (document.body.dataset.page === "book") initBookPage();
});
