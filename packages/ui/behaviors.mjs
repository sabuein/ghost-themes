/*
  @sabuein/ui: behaviors.mjs
  Small, dependency-free enhancers driven by data attributes in the templates.
  Import it (or load it as a module) on any page that uses those attributes:

      import "../vendor/ui/behaviors.mjs";

  Attributes
    data-popup="name|features"        opens the link in a sized popup window
    data-prevent-default              cancels the default click action
    data-action="back"                history.back()
    data-action="reload"              reloads the page
    data-toggle-target="id"           toggles a class on the element with that id
    data-toggle-class="class"         class to toggle (default "open")
    data-dialog="id"                  opens the matching <dialog> with showModal()
    data-range-output                 syncs a form's range input to its <output>
    data-img-fallback="hide|fade|mark|remove"  what to do when an image fails to load
*/

const run = () => {
    /* ---------- popup links ---------- */
    document.querySelectorAll("[data-popup]").forEach((link) => {
        link.addEventListener("click", (event) => {
            const [name, features] = link.dataset.popup.split("|");
            const popup = window.open(link.href, name || "share", features || "");
            if (popup) event.preventDefault();
        });
    });

    /* ---------- cancel default click ---------- */
    document.querySelectorAll("[data-prevent-default]").forEach((element) => {
        element.addEventListener("click", (event) => event.preventDefault());
    });

    /* ---------- back / reload buttons ---------- */
    document.querySelectorAll('[data-action="back"]').forEach((button) => {
        button.addEventListener("click", () => history.back());
    });
    document.querySelectorAll('[data-action="reload"]').forEach((button) => {
        button.addEventListener("click", () => window.location.reload());
    });

    /* ---------- class toggles ---------- */
    document.querySelectorAll("[data-toggle-target]").forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            const target = document.getElementById(trigger.dataset.toggleTarget);
            target?.classList.toggle(trigger.dataset.toggleClass || "open");
        });
    });

    /* ---------- dialogs ---------- */
    document.querySelectorAll("[data-dialog]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            document.getElementById(trigger.dataset.dialog)?.showModal();
        });
    });

    /* ---------- range input synced to an output element ---------- */
    document.querySelectorAll("form[data-range-output]").forEach((form) => {
        const range = form.querySelector('input[type="range"]');
        const output = form.querySelector("output");
        if (!range || !output) return;
        const sync = () => { output.value = parseInt(range.value, 10); };
        range.addEventListener("input", sync);
        sync();
    });

    /* ---------- image fallbacks ---------- */
    const applyFallback = (img) => {
        switch (img.dataset.imgFallback) {
            case "hide":
                img.style.display = "none";
                break;
            case "fade":
                img.style.opacity = "0";
                break;
            case "mark":
                img.style.outline = "thick dashed red";
                break;
            case "remove":
                img.remove();
                break;
        }
    };
    document.querySelectorAll("img[data-img-fallback]").forEach((img) => {
        // The image may already have failed before this module ran.
        if (img.complete && img.naturalWidth === 0) applyFallback(img);
        else img.addEventListener("error", () => applyFallback(img), { once: true });
    });
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
} else {
    run();
}

export default run;
