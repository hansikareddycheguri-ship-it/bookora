/* =====================================================
   Bookora — cart page (cart.html)
===================================================== */

const FREE_SHIPPING_FROM = 499;
const SHIPPING_FEE = 49;
const COUPONS = { BOOKORA10: 0.10, READMORE20: 0.20 };
const COUPON_KEY = "bookora-coupon";

function cartTotals() {
    const lines = Cart.items().map(item => {
        const book = getBookById(item.id);
        return { book, qty: item.qty, total: book.price * item.qty };
    });
    const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
    const code = localStorage.getItem(COUPON_KEY);
    const discount = Math.round(subtotal * (COUPONS[code] || 0));
    const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
    return {
        lines, subtotal, discount, shipping, code,
        items: lines.reduce((s, l) => s + l.qty, 0),
        total: subtotal - discount + shipping
    };
}

function renderCart() {
    const t = cartTotals();
    const tbody = document.getElementById("cart-items");
    const empty = t.lines.length === 0;

    document.querySelector(".table-wrap").hidden = empty;
    document.getElementById("cart-empty").hidden = !empty;
    document.getElementById("cart-summary").classList.toggle("is-empty", empty);

    tbody.innerHTML = t.lines.map(({ book, qty, total }) => `
        <tr>
            <td><a href="book.html?id=${book.id}">${coverImg(book, "M")}</a></td>
            <td>
                <strong><a href="book.html?id=${book.id}">${book.title}</a></strong><br>
                <small>${book.author}</small>
            </td>
            <td>${formatPrice(book.price)}</td>
            <td>
                <div class="qty-control">
                    <button type="button" data-qty="-1" data-id="${book.id}" aria-label="Decrease quantity">−</button>
                    <span>${qty}</span>
                    <button type="button" data-qty="1" data-id="${book.id}" aria-label="Increase quantity">+</button>
                </div>
            </td>
            <td><strong>${formatPrice(total)}</strong></td>
            <td><button type="button" class="remove-btn" data-remove="${book.id}" aria-label="Remove ${book.title}">✕</button></td>
        </tr>`).join("");

    document.getElementById("summary-items").textContent = t.items;
    document.getElementById("summary-subtotal").textContent = formatPrice(t.subtotal);
    document.getElementById("summary-discount").textContent =
        (t.discount ? `−${formatPrice(t.discount)} (${t.code})` : "—");
    document.getElementById("summary-shipping").textContent = t.shipping ? formatPrice(t.shipping) : "Free";
    document.getElementById("summary-total").textContent = formatPrice(t.total);

    const remaining = FREE_SHIPPING_FROM - (t.subtotal - t.discount);
    document.getElementById("shipping-note").textContent = remaining > 0
        ? `Add ${formatPrice(remaining)} more for free delivery.`
        : "🎉 You've unlocked free delivery!";
}

function renderWishlist() {
    const books = Wishlist.ids().map(getBookById).filter(Boolean);
    renderBooks(document.getElementById("wishlist-books"), books);
    document.getElementById("wishlist-empty").hidden = books.length > 0;
}

function initCartPage() {
    renderCart();
    renderWishlist();

    document.getElementById("cart-items").addEventListener("click", e => {
        const qtyBtn = e.target.closest("[data-qty]");
        const removeBtn = e.target.closest("[data-remove]");

        if (qtyBtn) {
            const item = Cart.items().find(i => i.id === Number(qtyBtn.dataset.id));
            Cart.setQty(item.id, item.qty + Number(qtyBtn.dataset.qty));
            renderCart();
        }

        if (removeBtn) {
            const book = getBookById(removeBtn.dataset.remove);
            Cart.remove(book.id);
            renderCart();
            showToast(`Removed “${book.title}”`, "info");
        }
    });

    // "Add to cart" from the wishlist grid (handled in main.js) → refresh table
    document.getElementById("wishlist-books").addEventListener("click", e => {
        if (e.target.closest("[data-add]")) setTimeout(renderCart, 0);
    });
    document.addEventListener("wishlist:change", renderWishlist);

    document.getElementById("coupon-form").addEventListener("submit", e => {
        e.preventDefault();
        const input = document.getElementById("coupon");
        const code = input.value.trim().toUpperCase();
        if (COUPONS[code]) {
            localStorage.setItem(COUPON_KEY, code);
            showToast(`Coupon ${code} applied — ${COUPONS[code] * 100}% off!`);
            input.value = "";
        } else {
            showToast("That coupon code isn't valid", "error");
        }
        renderCart();
    });

    document.getElementById("checkout-btn").addEventListener("click", () => {
        const t = cartTotals();
        if (!t.items) return;
        const user = readStore(STORAGE.user, null);
        const orderId = "BK" + Date.now().toString().slice(-6);
        document.getElementById("order-text").textContent =
            `${user ? user.name.split(" ")[0] + ", y" : "Y"}our order #${orderId} for ${t.items} book${t.items > 1 ? "s" : ""} ` +
            `(${formatPrice(t.total)}) has been placed. This is a demo store — no payment was taken.`;
        Cart.clear();
        localStorage.removeItem(COUPON_KEY);
        renderCart();
        document.getElementById("order-modal").hidden = false;
    });

    document.getElementById("order-modal").addEventListener("click", e => {
        if (e.target.id === "order-modal") e.currentTarget.hidden = true;
    });
}

document.addEventListener("DOMContentLoaded", initCartPage);
