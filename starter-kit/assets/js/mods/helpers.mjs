"use strict";

const id = (id) => document.getElementById(id),
    qs = (selector) => document.querySelector(selector),
    qsa = (selector) => document.querySelectorAll(selector);

const getFileSize = (numberOfBytes) => {
    const units = [
        "B",
        "KiB",
        "MiB",
        "GiB",
        "TiB",
        "PiB",
        "EiB",
        "ZiB",
        "YiB",
    ],
        exponent = Math.min(Math.floor(Math.log(numberOfBytes) / Math.log(1024)), units.length - 1),
        approx = numberOfBytes / 1024 ** exponent;

    return exponent === 0 ? `${numberOfBytes} bytes` : `${approx.toFixed(3)} ${units[exponent]} (${numberOfBytes} bytes)`;
};

const setCountries = () => {

    const countries = [
        "Afghanistan",
        "Albania",
        "Algeria",
        "Andorra",
        "Angola",
        "Anguilla",
        "Antigua &amp; Barbuda",
        "Argentina",
        "Armenia",
        "Aruba",
        "Australia",
        "Austria",
        "Azerbaijan",
        "Bahamas",
        "Bahrain",
        "Bangladesh",
        "Barbados",
        "Belarus",
        "Belgium",
        "Belize",
        "Benin",
        "Bermuda",
        "Bhutan",
        "Bolivia",
        "Bosnia &amp; Herzegovina",
        "Botswana",
        "Brazil",
        "British Virgin Islands",
        "Brunei",
        "Bulgaria",
        "Burkina Faso",
        "Burundi",
        "Cambodia",
        "Cameroon",
        "Canada",
        "Cape Verde",
        "Cayman Islands",
        "Central Arfrican Republic",
        "Chad",
        "Chile",
        "China",
        "Colombia",
        "Congo",
        "Cook Islands",
        "Costa Rica",
        "Cote D Ivoire",
        "Croatia",
        "Cuba",
        "Curacao",
        "Cyprus",
        "Czech Republic",
        "Denmark",
        "Djibouti",
        "Dominica",
        "Dominican Republic",
        "Ecuador",
        "Egypt",
        "El Salvador",
        "Equatorial Guinea",
        "Eritrea",
        "Estonia",
        "Ethiopia",
        "Falkland Islands",
        "Faroe Islands",
        "Fiji",
        "Finland",
        "France",
        "French Polynesia",
        "French West Indies",
        "Gabon",
        "Gambia",
        "Georgia",
        "Germany",
        "Ghana",
        "Gibraltar",
        "Greece",
        "Greenland",
        "Grenada",
        "Guam",
        "Guatemala",
        "Guernsey",
        "Guinea",
        "Guinea Bissau",
        "Guyana",
        "Haiti",
        "Honduras",
        "Hong Kong",
        "Hungary",
        "Iceland",
        "India",
        "Indonesia",
        "Iran",
        "Iraq",
        "Ireland",
        "Isle of Man",
        "Italy",
        "Jamaica",
        "Japan",
        "Jersey",
        "Jordan",
        "Kazakhstan",
        "Kenya",
        "Kiribati",
        "Kosovo",
        "Kuwait",
        "Kyrgyzstan",
        "Laos",
        "Latvia",
        "Lebanon",
        "Lesotho",
        "Liberia",
        "Libya",
        "Liechtenstein",
        "Lithuania",
        "Luxembourg",
        "Macau",
        "Macedonia",
        "Madagascar",
        "Malawi",
        "Malaysia",
        "Maldives",
        "Mali",
        "Malta",
        "Marshall Islands",
        "Mauritania",
        "Mauritius",
        "Mexico",
        "Micronesia",
        "Moldova",
        "Monaco",
        "Mongolia",
        "Montenegro",
        "Montserrat",
        "Morocco",
        "Mozambique",
        "Myanmar",
        "Namibia",
        "Nauro",
        "Nepal",
        "Netherlands",
        "Netherlands Antilles",
        "New Caledonia",
        "New Zealand",
        "Nicaragua",
        "Niger",
        "Nigeria",
        "North Korea",
        "Norway",
        "Oman",
        "Pakistan",
        "Palau",
        "Palestine",
        "Panama",
        "Papua New Guinea",
        "Paraguay",
        "Peru",
        "Philippines",
        "Poland",
        "Portugal",
        "Puerto Rico",
        "Qatar",
        "Reunion",
        "Romania",
        "Russia",
        "Rwanda",
        "Saint Pierre &amp; Miquelon",
        "Samoa",
        "San Marino",
        "Sao Tome and Principe",
        "Saudi Arabia",
        "Senegal",
        "Serbia",
        "Seychelles",
        "Sierra Leone",
        "Singapore",
        "Slovakia",
        "Slovenia",
        "Solomon Islands",
        "Somalia",
        "South Africa",
        "South Korea",
        "South Sudan",
        "Spain",
        "Sri Lanka",
        "St Kitts &amp; Nevis",
        "St Lucia",
        "St Vincent",
        "Sudan",
        "Suriname",
        "Swaziland",
        "Sweden",
        "Switzerland",
        "Syria",
        "Taiwan",
        "Tajikistan",
        "Tanzania",
        "Thailand",
        "Timor L'Este",
        "Togo",
        "Tonga",
        "Trinidad &amp; Tobago",
        "Tunisia",
        "Turkey",
        "Turkmenistan",
        "Turks &amp; Caicos",
        "Tuvalu",
        "Uganda",
        "Ukraine",
        "United Arab Emirates",
        "United Kingdom",
        "United States of America",
        "Uruguay",
        "Uzbekistan",
        "Vanuatu",
        "Vatican City",
        "Venezuela",
        "Vietnam",
        "Virgin Islands (US)",
        "Yemen",
        "Zambia",
        "Zimbabwe"
    ];

    try {
        const size = countries.length;

        console.log("Total countries: ", size);
        countries.forEach(country => {
            if (typeof country !== "string") throw new TypeError("Input must be a number");
            console.log("Country: ", country);
        });
    } catch (error) {
        console.log(error);
    }
};

const removeBadge = () => {
    navigator.clearAppBadge();
    // or
    navigator.setAppBadge(0);
};

const checkPushManager = () => {
    try {
        if (!("PushManager" in window)) {

            // Code to disable or hide push-related UI controls

            console.log("Push API is not supported");
            return false;
        }
    } catch (error) {
        console.log(error);
    }
};

/* ---------- PWA INSTALL ---------- */
const addAppInstallButton = () => {

    const installButton = id("appInstallBtn"),
        installed = window.localStorage.getItem("isAppInstalled");

    // Get the install button.
    /*
    const installButton = document.createElement("button");
    installButton.setAttribute("id", "appInstallButton");
    installButton.setAttribute("type", "button");
    installButton.setAttribute("title", "Install");
    installButton.innerText = "Install";
    document.body.appendChild(installButton);
    */

    if (!!installButton) {
        if (!!installed && installed === "true") id("appInstallBtn").remove();
        else if ("BeforeInstallPromptEvent" in window) {
            // Only relevant for browsers that support installation.
            // Variable to stash the `BeforeInstallPromptEvent`.
            let installEvent = null;

            // Function that will be run when the app is installed.
            const onInstall = () => {
                // Disable the install button.
                installButton.disabled = true;
                // Remove the install button.
                installButton.remove();
                // No longer needed.
                installEvent = null;
                // Set local storage
                window.localStorage.setItem("isAppInstalled", true);
            };

            window.addEventListener("beforeinstallprompt", (event) => {
                // Do not show the install prompt quite yet.
                event.preventDefault();
                // Stash the `BeforeInstallPromptEvent` for later.
                installEvent = event;
                // Enable the install button.
                installButton.disabled = false;
            });

            installButton.addEventListener("click", async () => {
                // If there is no stashed `BeforeInstallPromptEvent`, return.
                if (!installEvent) return;
                // Use the stashed `BeforeInstallPromptEvent` to prompt the user.
                installEvent.prompt();
                const result = await installEvent.userChoice;
                // If the user installs the app, run `onInstall()`.
                if (result.outcome === "accepted") onInstall();

                installButton.style.display = "inline-block";
            });

            // The user can decide to ignore the install button
            // and just use the browser prompt directly. In this case
            // likewise run `onInstall()`.
            window.addEventListener("appinstalled", () => onInstall());
        }
    }
};

const clearSiteData = () => {
    try {
        if (confirm("Are you sure you want to clear site data?")) {
            unregisterServiceWorkers();
            clearLocalStorage();
            clearSessionStorage();
            clearIndexedDB();
            clearCookies();
            clearCacheStorage();
            // Show confirmation message
            const messageElement = document.createElement("div");
            messageElement.textContent = "Site data has been cleared. The page will reload in three seconds...";
            messageElement.classList.add("flexy", "confirmation-message");
            document.body.appendChild(messageElement);
            setTimeout(() => {
                qs("*.confirmation-message").remove();
                window.location.reload();
            }, 3000);

        }
    } catch (error) {
        console.log(error);
    }
};

const unregisterServiceWorkers = () => {
    // Unregister all service workers
    if ("serviceWorker" in window.navigator) {
        window.navigator.serviceWorker.getRegistrations().then(registrations => {
            for (let registration of registrations) {
                registration.unregister();
            }
        }).catch(error => {
            console.error("Error unregistering service workers:", error);
        });
    }
};

const clearLocalStorage = () => {
    // Clear the local storage
    window.localStorage.clear();
};

const clearSessionStorage = () => {
    // Clear the session storage
    window.sessionStorage.clear();
};

const clearIndexedDB = () => {
    // Clear all IndexedDB databases:
    if (indexedDB && indexedDB.databases) {
        indexedDB.databases().then(databases => {
            databases.forEach(dbInfo => {
                indexedDB.deleteDatabase(dbInfo.name);
            });
        }).catch(error => {
            console.error("Error clearing IndexedDB:", error);
        });
    } else {
        console.warn("IndexedDB databases method is not supported in this browser.");
    }
};

const clearCookies = () => {
    // Clear all cookies, including third-party cookies
    document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    });
};

const clearCacheStorage = () => {
    // Clear all caches from the Cache Storage
    if ("caches" in window) {
        caches.keys().then(names => {
            for (let name of names) {
                caches.delete(name);
            }
        }).catch(error => {
            console.error("Error clearing cache storage:", error);
        });
    }
};

export {
    id,
    qs,
    qsa,
    getFileSize,
    setCountries,
    addAppInstallButton,
    clearSiteData
};