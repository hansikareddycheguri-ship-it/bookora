/* =====================================================
   Bookora — contact form validation (contact.html)
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const counter = document.getElementById("char-count");
    const success = document.getElementById("contact-success");
    const MAX = 500;

    function setError(input, text) {
        const group = input.closest(".form-group");
        group.classList.toggle("invalid", Boolean(text));
        group.querySelector(".error-msg").textContent = text || "";
        return !text;
    }

    message.setAttribute("maxlength", MAX);
    message.addEventListener("input", () => {
        counter.textContent = `${message.value.length} / ${MAX}`;
    });

    [name, email, message].forEach(input =>
        input.addEventListener("input", () => setError(input, "")));

    form.addEventListener("submit", e => {
        e.preventDefault();
        success.hidden = true;

        const ok = [
            setError(name, name.value.trim().length >= 3 ? "" : "Please enter your name."),
            setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? "" : "Please enter a valid email address."),
            setError(message, message.value.trim().length >= 10 ? "" : "Your message should be at least 10 characters.")
        ].every(Boolean);

        if (!ok) {
            form.querySelector(".invalid input, .invalid textarea")?.focus();
            return;
        }

        form.reset();
        counter.textContent = `0 / ${MAX}`;
        success.hidden = false;
        showToast("Message sent — thank you! 💌");
    });
});
