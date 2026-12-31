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

// Show the back-to-top button after 150px of scrolling
const toggleBackToTop = (container) => {
    if (!container) return;
    container.style.visibility = window.scrollY > 150 ? "visible" : "hidden";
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

const setupDialogs = () => {
    try { // body inert
        const dialogs = document.querySelectorAll("dialog"),
            showButtons = document.querySelectorAll("dialog + button"),
            closeButtons = document.querySelectorAll("dialog > button"),
            submitButtons = document.querySelectorAll("dialog > button"),
            outputs = document.querySelectorAll("*.modal > output");

        dialogs.forEach((dialog, index, arr) => {
            dialog.addEventListener("close", (event) => {
                window.document.body.style.overflow = "auto";
                event.preventDefault();

                if (dialog.returnValue === "cancel") {
                    console.log(dialog?.returnValue);
                } else if (dialog.returnValue === "confirm") {
                    console.log(dialog?.returnValue);
                }

                outputs[index].textContent = dialog.returnValue;
                dialogs[index].querySelector("form")?.reset();

                showButtons[index].scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "smooth",
                });
                showButtons[index].focus();
            });

            dialog.addEventListener("cancel", (event) => {
                event.preventDefault();
                dialogs[index].close();
            });
        });

        showButtons.forEach((button, index, arr) => button.addEventListener("click", () => {
            window.document.body.style.overflow = "hidden";
            dialogs[index].showModal();
            dialogs[index].querySelector("form")?.scrollIntoView();
        }));

        closeButtons.forEach((button, index, arr) => button.addEventListener("click", () => dialogs[index].close()));

        submitButtons.forEach((button, index, arr) => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                dialogs[index].close();
            });
        });

    } catch (error) {
        console.log(error);
    }
};

const showSubMenu = (triggerSelector, menuSelector) => {
    const trigger = document.querySelector(triggerSelector),
        menu = document.querySelector(menuSelector);
    if (!trigger || !menu) return; // the menu has no "Services" item

    /*
    trigger.addEventListener("mouseenter", (e) => menu.style.display = "flex");
    trigger.addEventListener("mouseleave", (e) => menu.style.display = "none");
    */

    trigger.addEventListener("click", (event) => {
        event.preventDefault();  // Prevent the default link behavior
        menu.classList.toggle("visible");
    });

    trigger.addEventListener("dblclick", (event) => {
        window.location.assign(trigger.getAttribute("href"));
    });

    // Optional: Close the sub-nav when clicking outside
    document.addEventListener("click", (event) => {
        if (!trigger.contains(event.target) && !menu.contains(event.target)) {
            menu.classList.remove("visible");
        }
    });
};

const hideMobileMenu = () => {
    const menu = document.querySelector(`*.app-header *.app-navigation *.primary-nav`);
    menu.style.display = "none";
    menu.removeEventListener("click", hideMobileMenu, false);
    document.querySelector(`#appHideMenu`).style.display = "none";
    document.querySelector(`#appShowMenu`).focus();
};

const showMobileMenu = () => {
    const menu = document.querySelector(`*.app-header *.app-navigation *.primary-nav`);
    menu.style.display = "flex";
    // menu.addEventListener("click", hideMobileMenu, false);
    document.querySelector(`#appHideMenu`).style.display = "inline-block";
    document.querySelector(`#appHideMenu`).focus();
};

export {
    closeCookiesButton,
    horizontalScrolling,
    toggleBackToTop,
    scrollBackToTop,
    setupDialogs,
    showSubMenu,
    showMobileMenu,
    hideMobileMenu
};