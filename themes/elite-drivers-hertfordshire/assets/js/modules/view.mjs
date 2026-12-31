"use strict";

const closeCookiesButton = (event) => {
    const banner = event?.currentTarget?.closest(".cookies") ?? document.getElementById("cookies");
    if (!banner) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return banner.remove();
    banner.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "ease-out" })
        .finished.then(() => banner.remove());
};

const isOverflowing = (el) => el.scrollWidth - el.clientWidth > el.scrollLeft;

const horizontalScrolling = (container, distance = 100, ms = 1000) => {
    if (!container || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer;
    const start = () => {
        clearInterval(timer);
        timer = setInterval(() => {
            container.scrollLeft = isOverflowing(container) ? container.scrollLeft + distance : 0;
        }, ms);
    };
    const stop = () => clearInterval(timer);
    container.addEventListener("mouseenter", stop);
    container.addEventListener("focusin", stop);
    container.addEventListener("mouseleave", start);
    start();
};

// When the user scrolls down 150px from the top of the document, show the button
const toggleBackToTopButton = (button) => {
    try {
        if (window.document.body.scrollTop > 150 || window.document.documentElement.scrollTop > 150) {
            button.style.visibility = "visible";
            // button.focus();
        } else {
            button.style.visibility = "hidden";
            button.blur();
        }
    } catch (error) {
        console.log(error);
    }
};

const scrollBackToTop = (event) => {
    try {
        event.preventDefault();
        window.document.body.scrollTop = 0; // For Safari
        window.document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
        return false;
    } catch (error) {
        console.log(error);
    }
};

const detectCapsLockOn = (input) => {
    try {
        const text = document.createElement("p");
        text.classList.add("warning");
        text.textContent = "WARNING! Caps lock is ON.";

        input.addEventListener("keyup", (event) => {
            if (event.getModifierState("CapsLock")) document.appendChild(text);
            else document.querySelectorAll("p.warning").forEach((item) => item.remove());
        });

    } catch (error) {
        console.log(error);
    }
};

const copyTextToClipboard = (copyText) => {
    try {
        // Select the text field
        copyText.select();
        copyText.setSelectionRange(0, 99999); // For mobile devices

        // Copy the text inside the text field
        navigator.clipboard.writeText(copyText.value);

        // Alert the copied text
        alert("Copied the text: " + copyText.value);
    } catch (error) {
        console.log(error);
    }
};

const pauseVideo = (video, button) => {
    // Pause and play the video, and change the button text
    try {
        if (video.paused) {
            video.play();
            button.innerHTML = "Pause";
        } else {
            video.pause();
            btn.innerHTML = "Play";
        }
    } catch (error) {
        console.log(error);
    }
};

const includeHTML = () => {
    // Add <div w3-include-html="content.html"></div>
    try {
        let z, i, elmnt, file, xhttp;
        /* Loop through a collection of all HTML elements: */
        z = document.getElementsByTagName("*");
        for (i = 0; i < z.length; i++) {
            elmnt = z[i];
            /*search for elements with a certain atrribute:*/
            file = elmnt.getAttribute("w3-include-html");
            if (file) {
                /* Make an HTTP request using the attribute value as the file name: */
                xhttp = new XMLHttpRequest();
                xhttp.onreadystatechange = function () {
                    if (this.readyState == 4) {
                        if (this.status == 200) { elmnt.innerHTML = this.responseText; }
                        if (this.status == 404) { elmnt.innerHTML = "Page not found."; }
                        /* Remove the attribute, and call this function once more: */
                        elmnt.removeAttribute("w3-include-html");
                        includeHTML();
                    }
                }
                xhttp.open("GET", file, true);
                xhttp.send();
                return false;
            }
        }
    } catch (error) {
        console.log(error);
    }
};

// Opening is done by data-dialog (see vendor/ui/behaviors.mjs). This adds the Close button and gives focus back.
const setupDialogs = () => {
    document.querySelectorAll("dialog[id]").forEach((dialog) => {
        let opener = null;
        document.querySelectorAll(`[data-dialog="${dialog.id}"]`).forEach((button) =>
            button.addEventListener("click", () => { opener = button; }));
        dialog.querySelector(":scope > button")?.addEventListener("click", () => dialog.close());
        dialog.addEventListener("close", () => opener?.focus());
    });
};

// A disabled fieldset is not checked and not sent, so a one-way booking needs no return details.
const setupReturnFields = () => {
    document.querySelectorAll('input[name="return-add"]').forEach((toggle) => {
        const fields = toggle.form?.querySelector("[data-return-fields]");
        if (!fields) return;
        const sync = () => { fields.disabled = !toggle.checked; };
        toggle.addEventListener("change", sync);
        toggle.form.addEventListener("reset", () => setTimeout(sync));
        sync();
    });
};

export {
    closeCookiesButton,
    horizontalScrolling,
    toggleBackToTopButton,
    scrollBackToTop,
    setupDialogs,
    setupReturnFields,
};