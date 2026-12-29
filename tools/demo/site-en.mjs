/*
  tools/demo/site-en.mjs: everything in an English demo set except the posts.
  `own` is true for starter-kit's demo site and false for a client's.
*/

export const words = {
    locale: "en",
    takeaway: "Takeaway:",
    keyPoints: "Key points",
    home: "Home", about: "About", guide: "Demo guide", tags: "Tags",
    cookies: "Cookies policy", privacy: "Privacy policy", terms: "Terms and conditions"
};

export const starterKit = {
    site: "Starter Kit",
    description: "A small, fast Ghost theme that installs like an app and reads in both directions."
};

// The keys are used by the posts. "owner" becomes the owner of the Ghost site.
export const authors = {
    layla: { name: "Layla Haddad", slug: "layla-haddad", bio: "Front-end designer writing about design systems, CSS and typography. Cares about the details readers feel before they notice." },
    noor: { name: "Noor Mansour", slug: "noor-mansour", bio: "Accessibility engineer and front-end developer. Believes the web should work for everyone, by default." },
    omar: { name: "Omar Khalil", slug: "omar-khalil", bio: "Performance and platform engineer who likes making publishing infrastructure fast, boring and reliable." },
    samira: { name: "Samira Odeh", slug: "samira-odeh", bio: "Writer and editor covering independent publishing, membership and the craft of keeping readers." }
};

export const tags = {
    "starter-kit": ["Starter Kit", "Posts about the starter-kit theme itself: what it includes, how it works and how to use it as the base for a new Ghost theme."],
    "getting-started": ["Getting Started", "From an empty folder to a running local Ghost site: install, theme upload and first steps."],
    "theme-development": ["Theme Development", "Handlebars templates, helpers, routing and validation: what you need to build or customise a Ghost theme."],
    "progressive-web-apps": ["Progressive Web Apps", "Installing a Ghost site as an app, service workers, offline pages and the web app manifest."],
    performance: ["Performance", "Loading, rendering and shipping less: practical web performance for a Ghost publication."],
    accessibility: ["Accessibility", "Screens, keyboards and assistive technology: building themes and sites that work for everyone."],
    "design-css": ["Design & CSS", "Typography, layout, colour and modern CSS for Ghost themes."],
    publishing: ["Publishing", "Writing, editing and running a publication on Ghost."],
    membership: ["Membership", "Members, subscriptions, newsletters and paywalls on Ghost."],
    "field-notes": ["Field Notes", "Short observations from building, testing and living with Ghost themes."]
};

export function features({ own }) {
    return own ? [
        ["Fast", "Plain HTML, CSS and JavaScript, with nothing extra to load."],
        ["Works offline", "Install it like an app and keep reading without a connection."],
        ["Two directions", "Arabic and English share one layout, mirrored properly."],
        ["Easy to change", "A few settings turn it into a new client's site."]
    ] : [
        ["First feature", "A sample card. Say in one line what you offer."],
        ["Second feature", "A sample card. Name something your customers ask for."],
        ["Third feature", "A sample card. Add a detail that sets you apart."],
        ["Fourth feature", "A sample card. Tell people where to start."]
    ];
}

const sample = (what) => ["callout", "ℹ️", `This is sample ${what} text. Replace it with your own before publishing the site.`, "blue"];

export function pages({ site, own, count, tagLinks }) {
    const list = [
        {
            slug: "about",
            title: own ? "About this demo" : `About ${site}`,
            excerpt: own ? "What starter-kit is, what this demo site shows, and how to make it your own." : `A sample introduction to ${site}.`,
            featureImage: "about",
            blocks: own ? [
                ["p", "This site is the live demo for <strong>starter-kit</strong>, the small Ghost theme that new themes are copied from. It uses plain Handlebars templates, one stylesheet and one script, with no front-end framework."],
                ["h2", "What is in the box"],
                ["ul", [
                    "A full set of Ghost templates, in Arabic and English.",
                    "An app: it can be installed, and it keeps working offline.",
                    "Light and dark colours, and layouts that work with a keyboard and a screen reader.",
                    "Optional parts, such as membership plans and related posts, that a site switches on when it needs them."
                ]],
                ["h2", "What this demo shows"],
                ["p", `The content is generated: ${count} posts under several tags, with featured posts, members-only and paid posts, and one post with every editor card.`],
                ["p", "The people, products and companies in the posts are fictional."],
                ["button", "Read the demo guide", "/demo-guide/"]
            ] : [
                sample("page"),
                ["p", `Introduce ${site} here. Say who you are, what you do and who you do it for, in two or three sentences.`],
                ["h2", "Our story"],
                ["p", "Say how you started and what matters to you. Readers remember one real detail better than a list of values."],
                ["h2", "Get in touch"],
                ["p", "Tell people the best way to reach you, and when they can expect an answer."]
            ]
        },
        own && {
            slug: "demo-guide",
            title: "Demo guide",
            excerpt: "A short tour of the site: what to open first and what each part of the demo is there to show.",
            featureImage: "demo-guide",
            blocks: [
                ["p", "This page is a map of the demo. Everything linked below exists on this site."],
                ["h2", "Start with the editor cards"],
                ["p", `Open <a href="/every-ghost-editor-card-demonstrated/">Every Ghost editor card, demonstrated</a> to see every card and text style, including images, galleries, callouts, toggles, bookmarks and the sign-up card.`],
                ["h2", "Browse the site"],
                ["ul", [
                    `<a href="/tags/">Browse by tag</a> to see the topics and their tag pages.`,
                    `Open an <a href="/author/layla-haddad/">author page</a>.`,
                    `Open <a href="/what-to-do-when-nobody-subscribes/">a members-only post</a> to see what visitors are shown.`,
                    `<a href="/offline/">The offline page</a> is what visitors see when they open a page that is not saved and there is no connection.`
                ]],
                ["h2", "Try the app"],
                ["p", "Install the site from the menu, switch between light and dark, search for a post, then turn off your connection and keep reading."],
                ["button", "About this demo", "/about/"]
            ]
        },
        {
            slug: "offline",
            title: "You are offline",
            excerpt: "There is no connection, but the site is still here.",
            blocks: [["p", "This page has not been saved on your device yet. Check your connection and try again."]]
        },
        {
            slug: "cookies-policy",
            title: words.cookies,
            excerpt: "How this site uses cookies and similar technologies.",
            blocks: [
                sample("policy"),
                ["h2", "What cookies are"],
                ["p", "Cookies are small text files that websites store on your device. They help a site remember your choices between pages and visits."],
                ["h2", "How this site uses them"],
                ["p", "The site remembers whether you chose light or dark colours and whether you closed the cookie notice. If you sign in as a member, a cookie keeps you signed in."],
                ["p", "If you install the site as an app, pages you visit are saved on your device so you can read them offline."],
                ["h2", "Managing cookies"],
                ["p", "You can delete or block cookies in your browser settings. Blocking essential cookies may stop some parts of the site from working."]
            ]
        },
        {
            slug: "privacy-policy",
            title: words.privacy,
            excerpt: "What this site collects, why, and what you can ask us to do about it.",
            blocks: [
                sample("policy"),
                ["h2", "What we collect"],
                ["p", "We collect what you choose to share, such as your email address when you subscribe or create an account."],
                ["p", "Server logs may record technical information such as your IP address, browser and requested pages, as with most websites."],
                ["h2", "How it is used"],
                ["p", "Your email address is used to send the newsletter and manage your account. It is not sold or shared for advertising."],
                ["h2", "Your rights"],
                ["p", "You can unsubscribe at any time and ask for your account to be deleted."]
            ]
        },
        {
            slug: "terms-and-conditions",
            title: words.terms,
            excerpt: "The simple rules for using this site.",
            blocks: [
                sample("terms"),
                ["h2", "Using this site"],
                ["p", "By using this site you agree to these terms. If you do not agree, please do not use the site."],
                ["h2", "Content"],
                ["p", "Content belongs to its author and may not be reproduced without permission."],
                ["h2", "Membership"],
                ["p", "Paid memberships renew until cancelled. You can cancel at any time and keep access until the end of the period you have paid for."]
            ]
        },
        {
            slug: "tags",
            title: "Browse by tag",
            excerpt: "Every topic on this site, with a link to its page.",
            blocks: [["p", tagLinks || "There are no tags yet."]]
        }
    ];
    return list.filter(Boolean);
}
