import { showToast } from "./toast.mjs";

// Sends the form in the background. Without JavaScript the form still posts normally.
export function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!(form instanceof HTMLFormElement)) return;
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        button.disabled = true;
        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            // Close first: a modal dialog covers the toast.
            form.closest("dialog")?.close();
            form.reset();
            showToast(form.dataset.sent, { type: "success" });
        } catch (error) {
            console.error("[contact] not sent:", error);
            form.closest("dialog")?.close(); // the text stays in the form
            showToast(form.dataset.failed, { type: "error", duration: 10000 });
        } finally {
            button.disabled = false;
        }
    });
}
