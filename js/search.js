/* =====================================================
   Bookora — search, filter & sort helpers
   Pure functions used by the catalogue page (books.js).
===================================================== */

function matchesSearch(book, query) {
    if (!query) return true;
    const haystack = [book.title, book.author, CATEGORIES[book.category], book.publisher]
        .join(" ")
        .toLowerCase();
    // every word typed must appear somewhere
    return query.toLowerCase().split(/\s+/).every(word => haystack.includes(word));
}

function matchesCategory(book, category) {
    return category === "all" || book.category === category;
}

const SORTERS = {
    popular: (a, b) => b.reviews - a.reviews,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    newest: (a, b) => b.year - a.year,
    title: (a, b) => a.title.localeCompare(b.title)
};

function filterBooks(books, { query = "", category = "all", sort = "popular" } = {}) {
    return books
        .filter(book => matchesSearch(book, query.trim()) && matchesCategory(book, category))
        .sort(SORTERS[sort] || SORTERS.popular);
}

// Small debounce so the list doesn't re-render on every keystroke.
function debounce(fn, wait = 200) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), wait);
    };
}
