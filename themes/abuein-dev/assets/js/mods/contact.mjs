"use strict";

import { showNotification } from "./notifier.mjs";
// import config from "../config.mjs";

const apiUrl = "https://formsubmit.co/ajax/salaheddin@abuein.dev";

// FormSubmit answers { success: "true" | "false", message }. Anything else, or no answer, is a failure.
const sendForm = async (body) => {
    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok || String(data.success) !== "true") throw new Error(data.message || `HTTP ${response.status}`);
};

// Contact form submission. The browser checks the required fields before "submit" fires.
const initializeContactForm = () => {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        if (data._honey) return; // a bot filled in the hidden field

        const { name, email, subject, service, message, _subject, _template } = data;
        button.disabled = true;
        try {
            await sendForm({ name, email, subject, service, message, _subject, _template });
            showNotification("Your message has been sent. We will get back to you soon.");
            form.reset();
        } catch (error) {
            console.error("The contact form was not sent:", error);
            showNotification("Your message was not sent. Please try again, or email salaheddin@abuein.dev.", "error", 10000);
        } finally {
            button.disabled = false;
        }
    });
};

export { initializeContactForm as default };
