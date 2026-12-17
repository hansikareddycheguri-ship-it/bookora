/* =====================================================
   Bookora — login & signup forms
   Front-end only: there is no server, so "logging in"
   just remembers your name and email in localStorage.
   Passwords are validated but never stored.
===================================================== */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ACCOUNTS_KEY = "bookora-accounts"; // [{ name, email, city, interests }]

function setError(input, message) {
    const group = input.closest(".form-group");
    const msg = group.querySelector(".error-msg");
    group.classList.toggle("invalid", Boolean(message));
    if (msg) msg.textContent = message || "";
    return !message;
}

function initPasswordToggles() {
    document.querySelectorAll(".toggle-password").forEach(btn => {
        btn.addEventListener("click", () => {
            const input = btn.previousElementSibling;
            const show = input.type === "password";
            input.type = show ? "text" : "password";
            btn.textContent = show ? "🙈" : "👁";
            btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
        });
    });
}

function passwordStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0–4
}

function loginAndRedirect(user, message) {
    writeStore(STORAGE.user, { name: user.name, email: user.email });
    showToast(message);
    setTimeout(() => (location.href = "index.html"), 1200);
}

/* ---------------- Login ---------------- */

function initLogin() {
    const form = document.getElementById("login-form");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    form.addEventListener("submit", e => {
        e.preventDefault();
        const ok = [
            setError(email, EMAIL_RE.test(email.value.trim()) ? "" : "Please enter a valid email address."),
            setError(password, password.value.length >= 6 ? "" : "Password must be at least 6 characters.")
        ].every(Boolean);
        if (!ok) return;

        const accounts = readStore(ACCOUNTS_KEY, []);
        const account = accounts.find(a => a.email === email.value.trim().toLowerCase());
        const name = account ? account.name : email.value.split("@")[0];
        loginAndRedirect({ name, email: email.value.trim() }, `Welcome back, ${name.split(" ")[0]}! 👋`);
    });

    document.querySelector(".forgot-link").addEventListener("click", e => {
        e.preventDefault();
        showToast("Password reset isn't available in this demo", "info");
    });
}

/* ---------------- Signup ---------------- */

function initSignup() {
    const form = document.getElementById("signup-form");
    const f = id => document.getElementById(id);
    const bar = f("strength-bar");
    const colors = ["#DC2626", "#F97316", "#EAB308", "#22C55E", "#16A34A"];

    f("password").addEventListener("input", () => {
        const s = passwordStrength(f("password").value);
        bar.style.width = `${(s / 4) * 100}%`;
        bar.style.background = colors[s];
    });

    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = f("fullname").value.trim();
        const email = f("email").value.trim().toLowerCase();
        const phone = f("phone").value.trim();
        const pw = f("password").value;

        const checks = [
            setError(f("fullname"), name.length >= 3 ? "" : "Please enter your full name."),
            setError(f("email"), EMAIL_RE.test(email) ? "" : "Please enter a valid email address."),
            setError(f("phone"), !phone || /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a valid 10-digit mobile number."),
            setError(f("password"), passwordStrength(pw) >= 3 && pw.length >= 8 ? "" :
                "Use 8+ characters with upper & lower case letters and a number."),
            setError(f("confirm"), pw && pw === f("confirm").value ? "" : "Passwords do not match.")
        ];

        const termsOk = f("terms").checked;
        f("terms-error").textContent = termsOk ? "" : "Please accept the Terms & Conditions.";

        if (!checks.every(Boolean) || !termsOk) {
            form.querySelector(".invalid input")?.focus();
            return;
        }

        const accounts = readStore(ACCOUNTS_KEY, []).filter(a => a.email !== email);
        accounts.push({
            name, email,
            city: f("city").value,
            interests: [...form.querySelectorAll("[name=interests]:checked")].map(c => c.value)
        });
        writeStore(ACCOUNTS_KEY, accounts);

        loginAndRedirect({ name, email }, `Account created — welcome to Bookora, ${name.split(" ")[0]}! 🎉`);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initPasswordToggles();
    // clear an error as soon as the user edits the field
    document.querySelectorAll(".auth-form input").forEach(input =>
        input.addEventListener("input", () => input.closest(".form-group")?.classList.remove("invalid")));

    if (document.getElementById("login-form")) initLogin();
    if (document.getElementById("signup-form")) initSignup();
});
