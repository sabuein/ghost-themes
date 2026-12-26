/*
  tools/demo-content-clusters-1.mjs: demo posts, clusters 1-5.

  Content data for tools/demo-content.mjs. Each cluster becomes one primary tag;
  each post is plain data, the builder turns it into Ghost HTML and Lexical.

  Post fields:
    title, excerpt, authors (author keys), tags (extra tag keys),
    featured (true), visibility ("members" | "paid"), image (false to omit),
    caption (feature image caption), lead (HTML), points (HTML strings),
    takeaway (HTML), blocks (see renderBlock in demo-content.mjs).
*/

export const clusters1 = [
    {
        key: "showcase",
        tag: "starter-kit",
        pointsTitle: "What this demonstrates",
        posts: [
            {
                title: "Every Ghost editor card, demonstrated",
                excerpt: "A single post that uses every Ghost editor card and text style, so you can see how starter-kit styles each one.",
                authors: ["owner"],
                featured: true,
                caption: "A demo image from picsum.photos",
                lead: `This post exists to show you every card the Ghost editor can produce, rendered by the <a href="/about/">starter-kit theme</a>. Scroll through it when you are styling a new theme, or use it as a reference when you write your own posts.`,
                takeaway: "If a card looks off on your site, compare it with the markup in this post, then adjust the card styles in your theme.",
                blocks: [
                    ["h2", "Headings and text"],
                    ["h3", "A level-three heading"],
                    ["p", `A paragraph with <strong>bold</strong>, <em>italic</em>, <code>inline code</code>, <mark>highlighted text</mark>, <s>struck text</s>, <sup>superscript</sup>, and a <a href="https://ghost.org/">regular link</a>. The editor calls this the text style card.`],
                    ["p", "And a second plain paragraph, so you can judge the spacing between paragraphs and the measure of the line length."],
                    ["h2", "Lists"],
                    ["ul", ["Unordered list item one", "Item two with <strong>bold text</strong>", "Item three"]],
                    ["ol", ["Ordered step one", "Ordered step two", "Ordered step three"]],
                    ["h2", "Quote and divider"],
                    ["quote", "Design is not just what it looks like and feels like. Design is how it works. — Steve Jobs"],
                    ["hr"],
                    ["h2", "Code"],
                    ["code", "js", "const greeting = \"Hello, Ghost\";\nconst version = 6;\n\nconsole.log(greeting, version);"],
                    ["h2", "Images"],
                    ["img", "showcase-image-regular", "A regular width image card", "A regular-width image card stays inside the content column."],
                    ["img", "showcase-image-wide", "A wide image card", null, "wide"],
                    ["img", "showcase-image-full", "A full width image card", null, "full"],
                    ["h2", "Gallery"],
                    ["gallery", ["showcase-gallery-1", "showcase-gallery-2", "showcase-gallery-3"], "A three-image gallery card"],
                    ["h2", "Callouts, toggle and button"],
                    ["callout", "💡", `A blue callout with a tip. It supports <strong>bold</strong> and a <a href="/about/">link</a>.`, "blue"],
                    ["callout", "⚠️", "A yellow callout for warnings.", "yellow"],
                    ["toggle", "Is this a toggle card?", "Yes. Click the heading to expand or collapse this content. Toggles are useful for FAQs."],
                    ["button", "About this theme", "/about/"],
                    ["h2", "Bookmark, embed, video and audio"],
                    ["bookmark", {
                        url: "https://ghost.org/",
                        title: "Ghost: the independent publishing platform",
                        description: "The website for Ghost, the publishing platform this theme is built for.",
                        publisher: "Ghost",
                        author: "John O'Nolan",
                        icon: "https://picsum.photos/seed/showcase-bookmark-icon/64/64",
                        thumbnail: "https://picsum.photos/seed/showcase-bookmark-thumb/600/300",
                        caption: "A bookmark card with a caption"
                    }],
                    ["embed", "https://www.youtube.com/embed/aqz-KE-bpKQ", "An embed card (an iframe) with a caption"],
                    ["video", "https://mdn.github.io/shared-assets/videos/flower.mp4", "A video card with a poster image"],
                    ["audio", "https://mdn.github.io/shared-assets/audio/t-rex-roar.mp3", "A short audio card, 8 seconds"],
                    ["h2", "File and product"],
                    ["file", {
                        href: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                        title: "Sample PDF",
                        caption: "A small test file you can download",
                        fileName: "sample.pdf",
                        fileSize: "13 KB"
                    }],
                    ["product", {
                        title: "Starter Kit Pro",
                        description: "A fictional product card, used here only to show the styling. It links nowhere real.",
                        image: "https://picsum.photos/seed/showcase-product/240/240",
                        rating: 4,
                        buttonText: "View product",
                        buttonUrl: "https://ghost.org/"
                    }],
                    ["h2", "Header and HTML cards"],
                    ["header", {
                        header: "A header card",
                        subheader: "Big, bold and perfect for chapter breaks or landing pages.",
                        buttonText: "Read the demo guide",
                        buttonUrl: "/demo-guide/",
                        image: "https://picsum.photos/seed/showcase-header/1600/600"
                    }],
                    ["html", "<table style=\"border-collapse: collapse; width: 100%;\"><thead><tr><th style=\"border: 1px solid #999; padding: 8px; text-align: left;\">Card</th><th style=\"border: 1px solid #999; padding: 8px; text-align: left;\">Use it for</th></tr></thead><tbody><tr><td style=\"border: 1px solid #999; padding: 8px;\">Callout</td><td style=\"border: 1px solid #999; padding: 8px;\">Tips and warnings</td></tr><tr><td style=\"border: 1px solid #999; padding: 8px;\">Toggle</td><td style=\"border: 1px solid #999; padding: 8px;\">FAQs and extra detail</td></tr><tr><td style=\"border: 1px solid #999; padding: 8px;\">Header</td><td style=\"border: 1px solid #999; padding: 8px;\">Chapter breaks</td></tr></tbody></table>"],
                    ["h2", "Signup card"],
                    ["signup", {
                        header: "Enjoying the demo?",
                        subheader: "Subscribe to get new posts by email.",
                        disclaimer: "No spam. Unsubscribe at any time.",
                        buttonText: "Subscribe"
                    }],
                    ["p", `The paywall card is best shown inside a members-only post, because it only has an effect when the post is restricted. See <a href="/what-to-put-behind-the-paywall/">What to put behind the paywall</a>.`]
                ]
            },
            {
                title: "Ten things to try on the demo site",
                excerpt: "A quick checklist of the theme features you can test in a few minutes, from installing the app to reading a members-only post while signed out.",
                authors: ["owner"],
                lead: "This site exists to be poked at. Here is a short list of things worth trying, in roughly the order a curious visitor would try them.",
                points: [
                    "Install the site as an app from your browser menu, then open it once and turn on airplane mode to see the <a href=\"/designing-the-offline-page/\">offline page</a>.",
                    "Toggle dark mode with the moon button and refresh: the choice is remembered.",
                    "Use the search button in the header to find a post by title.",
                    "Open a members-only post while signed out to see the gated preview, then create a free account through the portal and read the rest.",
                    "Visit a tag page and an author page, then page through the 100 demo posts ten at a time.",
                    "Check the home page sections: hero, featured posts, latest posts, tags and the signup form.",
                    "Read the kitchen-sink post, Every Ghost editor card, demonstrated, to see all card styles in one place.",
                    "Resize the window down to phone width and watch the navigation collapse into the menu button.",
                    "Open the comments on a public post and leave one if you are signed in.",
                    "Subscribe to the newsletter from any signup card and confirm your address."
                ],
                takeaway: "If something on this list behaves unexpectedly, that is a bug worth reporting. A starter kit is only as good as the edge cases we have walked through.",
                blocks: [
                    ["callout", "🧪", "These are demo posts. The products, people and companies in them are fictional, apart from the theme itself.", "blue"]
                ]
            },
            {
                title: "How the starter kit is put together",
                excerpt: "The folder layout, templates, partials and assets of the starter-kit theme, and why each one exists.",
                authors: ["owner"],
                lead: "The starter kit is deliberately small. Every file is there for a reason you can explain in a sentence, which makes it a good base for a new theme.",
                points: [
                    "Templates: default, home, index, post, page, tag, author, error, error-404, error-4xx and custom-offline.",
                    "Partials: header, footer, navigation, post-card, the loop partials, cta-signup, cookies, sharing, prev-next, discussion and the icon and brand sets.",
                    "Assets: plain CSS split into component files, ES modules under assets/js/mods, a web app manifest and a service worker that wraps the shared Ghost PWA core.",
                    "package.json: theme config for posts_per_page, image_sizes, custom settings and the zip exclude list."
                ],
                takeaway: "Copy the folder, rename it, update package.json, and you have a new theme with a working PWA foundation.",
                blocks: [
                    ["h2", "A typical folder tree"],
                    ["code", "text", "starter-kit/\n  default.hbs\n  home.hbs\n  index.hbs\n  post.hbs\n  page.hbs\n  tag.hbs\n  author.hbs\n  custom-offline.hbs\n  error.hbs\n  error-404.hbs\n  error-4xx.hbs\n  package.json\n  app.webmanifest\n  service-worker.mjs\n  partials/\n  locales/\n  assets/\n    css/\n    js/\n    images/"],
                    ["p", `The theme file list is checked by <a href="/theme-validation-with-gscan/">gscan</a>, so renaming or removing a required template fails loudly during validation.`]
                ]
            },
            {
                title: "Content styles: headings, lists and quotes",
                excerpt: "How starter-kit styles the typographic elements that every post uses, with nothing but a class-free content wrapper.",
                authors: ["layla"],
                lead: "Most of what readers see is plain text. Before worrying about cards, get headings, paragraphs, lists and quotes right.",
                points: [
                    "Headings use a fluid scale built with clamp(), so they shrink on small screens without extra breakpoints.",
                    "Paragraph measure is capped for readability rather than running the full width of a wide monitor.",
                    "Lists and blockquotes inherit the same rhythm as paragraphs, so long articles stay comfortable."
                ],
                takeaway: "Good typography is invisible. Style the text first, and the cards will sit naturally inside it.",
                blocks: [
                    ["h2", "A level-two heading"],
                    ["p", "Body text with a <a href=\"/about/\">link</a>, <strong>strong emphasis</strong> and <em>italic emphasis</em>."],
                    ["h3", "A level-three heading"],
                    ["ul", ["A short list item", "A slightly longer list item that wraps onto a second line", "A third item"]],
                    ["quote", "Write for the reader who is skimming, and reward the one who stays."],
                    ["h2", "A second level-two heading"],
                    ["p", "After a quote, the text picks up again. That is all this demo needs to show: contrast, rhythm and enough white space."]
                ]
            },
            {
                title: "Image cards, galleries and captions",
                excerpt: "Regular, wide and full-width image cards, plus a gallery, so you can check how the theme handles each width.",
                authors: ["noor"],
                lead: "Ghost gives you three image widths and a gallery card. Starter-kit keeps each one inside the grid without horizontal scrolling.",
                points: [
                    "Regular images stay in the text column.",
                    "Wide images break out slightly on larger screens.",
                    "Full-width images span the viewport, and galleried images share a row."
                ],
                takeaway: "Always write useful alt text, and keep captions for context, not for repetition.",
                blocks: [
                    ["img", "images-regular", "People walking past a painted wall", "A regular image card with a caption.", null],
                    ["img", "images-wide", "A wide landscape viewed from a hill", "A wide image card.", "wide"],
                    ["img", "images-full", "A full-bleed city skyline at dusk", null, "full"],
                    ["gallery", ["images-gallery-a", "images-gallery-b", "images-gallery-c"], "A gallery card with three images"]
                ]
            },
            {
                title: "Members, paid posts and the paywall card",
                excerpt: "How visibility, the paywall card and the members portal work together in a Ghost theme.",
                authors: ["layla"],
                lead: "Ghost has three post visibilities: public, members and paid. You can also place a paywall card inside a post to show guests a preview.",
                points: [
                    "A public post is readable by everyone.",
                    "A members post is readable by any signed-in free or paid member.",
                    "A paid post is readable by paid members only; everything after the paywall card is hidden from everyone else."
                ],
                takeaway: "Gate content sparingly. If most of the site is behind a wall, search engines and casual readers see very little.",
                blocks: [
                    ["h2", "Where the gating happens"],
                    ["p", "The theme does not hide anything itself. Ghost decides what a visitor may read and passes the post to the template with an access flag. When access is false, the content helper renders a call to action instead of the body."],
                    ["callout", "🔐", "Try it: open a members-only post in a private window. The introduction stays visible and the rest is replaced by a signup prompt.", "blue"],
                    ["p", `The paywall card in the editor compiles to a special comment in the HTML. Ghost cuts the rendered post at that point for visitors without access, which is why the introduction must come before it.`]
                ]
            },
            {
                title: "Dark mode, navigation and the app installer",
                excerpt: "The small interface pieces starter-kit ships with: a theme toggle, a collapsible menu and an install button for the PWA.",
                authors: ["omar"],
                lead: "Beyond the templates, starter-kit ships a handful of small ES modules that handle the interface details visitors notice.",
                points: [
                    "Dark mode flips CSS custom properties and stores the choice in local storage, defaulting to the system preference.",
                    "The menu button opens the primary navigation on narrow screens and closes on Escape.",
                    "The install button appears when the browser fires its install prompt, and hides itself otherwise."
                ],
                takeaway: "Each behaviour is a small module in assets/js/mods, so a new theme can keep the ones it wants and delete the rest.",
                blocks: [
                    ["p", "The buttons in the header all share one pattern: a data attribute hooks the button to a module, and the module does one thing. That keeps the JavaScript easy to remove."]
                ]
            },
            {
                title: "Search, comments and recommendations",
                excerpt: "How starter-kit integrates Ghost's built-in search, native comments and recommendations without extra services.",
                authors: ["samira"],
                lead: "Ghost bundles several features that used to need third-party embeds. Starter-kit turns them on with a few lines of template code and one script tag each.",
                points: [
                    "Search uses Ghost's Sodo Search script and the data-ghost-search attribute on the header button.",
                    "Comments use the native comments helper, gated by the site's comments setting and the post's visibility.",
                    "Recommendations render through the recommendations helper when the feature is enabled in Ghost Admin."
                ],
                takeaway: "Less third-party JavaScript means less to break, less to block and a faster page for readers.",
                blocks: [
                    ["p", `The home page recommends other publications when the site has recommendations: <code>{{recommendations}}</code> renders a list with favicons and descriptions.`]
                ]
            },
            {
                title: "A tour of the home page sections",
                excerpt: "What each section of starter-kit's home template shows and where its data comes from.",
                authors: ["owner"],
                lead: "The home template is a stack of simple sections. Each one is a partial or a short block you can reorder or delete.",
                points: [
                    "Hero: the site cover image, title and description, with a drawing shown when no cover is set.",
                    "Feature cards: four static cards describing the theme; rewrite them for your project.",
                    "Featured posts: a get helper call that lists featured posts, up to posts_per_page.",
                    "Latest posts and tags: the newest posts and a list of the busiest tags.",
                    "Signup form and recommendations: shown when the site has members and recommendations enabled."
                ],
                takeaway: "Read home.hbs top to bottom once. It is short, and every section can be lifted into another theme.",
                blocks: [
                    ["p", `The page you are on now is the front page. If you set Ghost to show a single page there instead, the same home template is skipped and the page template takes over.`]
                ]
            },
            {
                title: "The road ahead for the starter kit",
                excerpt: "What is planned next for the theme and its shared packages, and what will stay deliberately simple.",
                authors: ["owner"],
                featured: true,
                lead: "The starter kit is meant to stay small, so most of the work ahead is about making it easier to clone and easier to ship.",
                points: [
                    "Share small UI modules through an npm workspace package instead of copying them between themes.",
                    "Inline the component CSS at build time so one stylesheet can be cached for a year.",
                    "Add an internal search endpoint to the demo site and document the theme's custom settings.",
                    "Publish a release zip with every demo post already available as a separate import file.",
                    "Keep the front end framework-free: no build step required to edit a template."
                ],
                takeaway: "If a feature cannot be explained in a sentence and deleted in a minute, it belongs in a fork, not in the starter kit.",
                blocks: [
                    ["quote", "A starter kit is finished not when there is nothing left to add, but when there is nothing left to take away."]
                ]
            }
        ]
    },
    {
        key: "getting-started",
        tag: "getting-started",
        pointsTitle: "Key steps",
        posts: [
            {
                title: "Install Ghost locally in ten minutes",
                excerpt: "A short walkthrough for installing Ghost on your own machine with the Ghost CLI, Node.js and SQLite.",
                authors: ["omar"],
                featured: true,
                lead: "You only need Node.js and the Ghost CLI to get a working local publication. This is the fastest path from nothing to a running site.",
                points: [
                    "Install Node.js 22 with a version manager, then install ghost-cli globally.",
                    "Create an empty folder, change into it and run ghost install local.",
                    "Open http://localhost:2368 and finish the setup screen to create your owner account.",
                    "Use ghost start, ghost stop and ghost restart to control the instance.",
                    "Install a theme by linking or copying its folder into content/themes."
                ],
                takeaway: "Once it runs locally you can break anything safely: keep a backup, try a theme, and ask Ghost to reinstall dependencies if needed.",
                blocks: [
                    ["code", "bash", "npm install -g ghost-cli@latest\n\nmkdir ghost-demo && cd ghost-demo\nghost install local\n\n# later\nghost status\nghost log"],
                    ["callout", "💡", "A local install uses SQLite by default, so there is no database server to manage.", "blue"]
                ]
            },
            {
                title: "Your first post: from draft to published",
                excerpt: "The editor workflow for a first post, including titles, excerpts, feature images and choosing a template.",
                authors: ["noor"],
                lead: "Ghost's editor is a block editor: press Enter or type a slash to add cards, or drop images straight into the canvas.",
                points: [
                    "Give the post a clear title and write a custom excerpt, which is what cards and social previews show.",
                    "Add a feature image and alt text, and drag images in the body to create image cards.",
                    "Use the settings panel to pick a tag, an author and, if needed, a custom template.",
                    "Press Publish and confirm; the post appears at its permalink straight away."
                ],
                takeaway: "Write the title last. It is much easier to name a post once you know what it actually says.",
                blocks: [
                    ["p", "A draft stays private to staff until you publish it. Scheduled posts stay hidden until their publish date, so you can queue a week's worth in one sitting."]
                ]
            },
            {
                title: "Understanding the Ghost content model",
                excerpt: "Posts, pages, tags, authors, tiers and newsletters: how Ghost organises content and what each piece is for.",
                authors: ["layla"],
                lead: "Ghost separates content into a few simple types. Knowing which is which saves you from fighting the platform later.",
                points: [
                    "Posts appear in collections, feeds and pagination; pages do not.",
                    "Tags group posts and create an archive page for each one; internal tags (starting with a hash) are hidden from the public site.",
                    "Authors are staff users with public profiles that list their posts.",
                    "Tiers and newsletters control who can read a post and who receives it by email."
                ],
                takeaway: "If something should show in the latest-posts list, it is a post. If it is a one-off destination like an about page, make it a page.",
                blocks: [
                    ["p", `Try it: the <a href="/about/">about page</a> is a page, so it never appears in the lists on the home page.`]
                ]
            },
            {
                title: "Users, roles and permissions on a small team",
                excerpt: "What each staff role can do in Ghost, and a simple division of roles for a small publication.",
                authors: ["layla"],
                lead: "Ghost has five staff roles. For most small teams, the useful distinction is simply who may publish and who may only draft.",
                points: [
                    "Owners and Administrators can change settings and manage staff.",
                    "Editors can publish and manage other people's posts and tags.",
                    "Authors can publish their own posts; Contributors can draft posts for review.",
                    "One account can only hold one role, so keep extra people as Authors rather than mixing roles."
                ],
                takeaway: "Keep the Owner account for billing and ownership, and let an Editor run the day-to-day work.",
                blocks: [
                    ["p", "Invited staff get an email to set their password. Imported staff are locked until they do the same, which is a safety feature, not a bug."]
                ]
            },
            {
                title: "Navigating the Ghost Admin dashboard",
                excerpt: "A map of Ghost Admin: posts, pages, tags, members, analytics, settings and the code injection fields you should avoid.",
                authors: ["samira"],
                lead: "Ghost Admin is small enough to learn in an afternoon. The sidebar is the map.",
                points: [
                    "Posts, Pages and Tags are the content screens, each with filters and a search box.",
                    "Members shows your audience and their status; Analytics shows what people read.",
                    "Settings holds design, navigation, membership, newsletters and integrations.",
                    "Custom integrations in Settings let you create Admin and Content API keys."
                ],
                takeaway: "If you are unsure where something lives, press the search in Settings: it jumps straight to the setting by name.",
                blocks: [
                    ["p", `The most dangerous screen is the per-post code injection panel. Leave it empty unless a verified embed requires it, and prefer the HTML card for raw markup.`]
                ]
            },
            {
                title: "Setting up navigation and menus",
                excerpt: "How primary and secondary navigation are stored in Ghost and rendered by the navigation helper.",
                authors: ["omar"],
                lead: "Ghost stores navigation as two collections of label and URL pairs, and themes render them with the navigation helper.",
                points: [
                    "Primary navigation is the main menu in Settings, Design and branding.",
                    "Secondary navigation is used by the footer in starter-kit.",
                    "Links can point to pages, tags, external sites or portal screens like signup.",
                    "Drag items to reorder them; the order in Admin is the order on the site."
                ],
                takeaway: "Five or fewer primary links is plenty. Put the rest in the footer or on a guide page.",
                blocks: [
                    ["p", "The header partial renders both the logo and the primary menu; the footer partial renders the secondary menu and the social links."]
                ]
            },
            {
                title: "Images and responsive sizes in Ghost",
                excerpt: "How Ghost resizes uploaded images and how a theme asks for the right size with the img_url helper.",
                authors: ["noor"],
                lead: "Ghost stores one original image and serves resized versions on request. A theme chooses the sizes it needs, and the browser chooses which one to download.",
                points: [
                    "Image sizes are declared in the theme's package.json under config.image_sizes.",
                    "The img_url helper adds a size parameter, producing URLs like the s or l variants.",
                    "A srcset list lets the browser pick a small file on a phone and a large one on a desktop.",
                    "External image URLs are left untouched by img_url, which is handy for demo content and CDNs."
                ],
                takeaway: "Always pass sizes and lazy loading on body images, and reserve fetchpriority for the one image above the fold.",
                blocks: [
                    ["p", "The same approach is described in the performance cluster, under Images: sizes, srcset and lazy loading."]
                ]
            },
            {
                title: "A practical guide to Ghost editor cards",
                excerpt: "When to reach for each editor card, from callouts and toggles to headers, galleries and the signup card.",
                authors: ["samira"],
                lead: "The editor has a lot of cards. Most posts only need three or four of them, used with intent.",
                points: [
                    "Callouts are for tips and warnings; keep them short so they stay noticeable.",
                    "Toggles hide detail: great for FAQs and long asides.",
                    "Buttons are for one clear next step; links in paragraphs do the rest.",
                    "Header cards break up long posts and give a section a visual start.",
                    "Product and file cards are for actual products and downloads."
                ],
                takeaway: "If a card needs explaining, a paragraph would probably do the job better.",
                blocks: [
                    ["p", `For every card in one post, read <a href="/every-ghost-editor-card-demonstrated/">Every Ghost editor card, demonstrated</a>.`]
                ]
            },
            {
                title: "Backups, exports and moving a Ghost site",
                excerpt: "What a Ghost export contains, what it does not, and how to move content safely between sites.",
                authors: ["omar"],
                lead: "Ghost can export all of your content as a JSON file. It is a backup of words and settings, not of images or the database itself.",
                points: [
                    "The export includes posts, pages, tags, authors, tiers, newsletters and settings.",
                    "Uploaded images live in content/images and must be copied separately.",
                    "Themes are not exported; install the theme ZIP on the new site.",
                    "Importing into a site that already has the same posts creates duplicates or renamed slugs, so import into a clean site or take a backup first."
                ],
                takeaway: "Before any migration, take both an export and a full copy of the database and images, so you can always roll back.",
                blocks: [
                    ["callout", "⚠️", "The export file can contain secrets such as a Mailgun key. Treat it as private and never commit it to a repository.", "yellow"]
                ]
            },
            {
                title: "Built-in membership features at a glance",
                excerpt: "Free and paid members, the portal, newsletter subscriptions and magic links: what Ghost gives you without extra plugins.",
                authors: ["layla"],
                visibility: "members",
                lead: "Ghost's membership features cover the whole loop: signup, payment, newsletter delivery and account management.",
                points: [
                    "The portal handles sign in, sign up, account settings and plan changes.",
                    "Newsletters are configured in Admin and delivered through your email provider.",
                    "A member signs in with a magic link; no passwords are stored.",
                    "Access to posts is decided by a post's visibility and the member's tier."
                ],
                takeaway: "Try the public signup form first; it is the same portal flow that paid subscriptions use.",
                blocks: [
                    ["p", "This post is members-only, so if you can read this sentence you are signed in. If you were signed out, you would have seen only the introduction and a signup prompt."]
                ]
            }
        ]
    },
    {
        key: "theme-development",
        tag: "theme-development",
        pointsTitle: "Key points",
        posts: [
            {
                title: "How a Ghost theme is structured",
                excerpt: "The required templates, the optional templates and the partials a Ghost theme can provide, and how Ghost picks one for a URL.",
                authors: ["owner"],
                featured: true,
                lead: "A Ghost theme is a folder of Handlebars templates, CSS, JavaScript and a package.json. Ghost chooses a template for each request from a fixed hierarchy.",
                points: [
                    "default.hbs is the layout; every other template starts with a layout comment pointing at it.",
                    "Each route has a template: index for lists, post for posts, page for pages, tag and author for archives.",
                    "Custom templates start with custom-, and post-plus-page templates start with post- or page-.",
                    "Partials live in partials/ and are included by name."
                ],
                takeaway: "When a page looks wrong, write down which template Ghost chose. Nine out of ten theme problems end there.",
                blocks: [
                    ["code", "handlebars", "{{!< default}}\n{{!-- post.hbs --}}\n{{#post}}\n  <h1>{{title}}</h1>\n  {{content}}\n{{/post}}"],
                    ["p", "The starter kit templates are short enough to read in one sitting. Start with default.hbs and follow the partials."]
                ]
            },
            {
                title: "Handlebars helpers you will actually use",
                excerpt: "The Ghost helpers that cover most theme work: content, img_url, get, foreach, match, social_url and friends.",
                authors: ["owner"],
                lead: "Ghost adds a lot of helpers to Handlebars. In day-to-day theme work you keep reaching for the same small set.",
                points: [
                    "{{content}} prints the rendered post body; {{excerpt}} and {{reading_time}} fill cards.",
                    "{{img_url}} produces resized image URLs; {{asset}} produces versioned theme asset URLs.",
                    "{{#get}} fetches posts, tags or authors outside the current context.",
                    "{{#match}} and {{#has}} make simple conditionals without custom code.",
                    "{{#social_accounts}} iterates the site's or an author's social links."
                ],
                takeaway: "Read the official helper reference once, then keep it bookmarked. Guessing helper names is slower than looking them up.",
                blocks: [
                    ["code", "handlebars", "{{#get \"posts\" filter=\"featured:true\" limit=\"3\"}}\n  {{#foreach posts}}\n    <a href=\"{{url}}\">{{title}}</a>\n  {{/foreach}}\n{{/get}}"]
                ]
            },
            {
                title: "Context, blocks and partials in Ghost templates",
                excerpt: "How the data context changes inside foreach, post and get blocks, and how to pass values to partials.",
                authors: ["layla"],
                lead: "Handlebars is all about context: the object a template is currently looking at. Most confusion comes from losing track of it.",
                points: [
                    "Inside {{#foreach posts}}, the context is a post; ../ steps back to the parent.",
                    "{{#post}} and {{#page}} switch context to the current entry.",
                    "{{#get}} blocks introduce their own collection context.",
                    "Partials receive the current context unless you pass a value.",
                    "{{> \"name\" someValue}} passes a value to a partial."
                ],
                takeaway: "When a field is empty, log the context with a quick debug partial or print {{log this}} before assuming the data is missing.",
                blocks: [
                    ["p", "The post-card partial is used from several loops. It relies on the current context being a post, which is why every caller sits inside a foreach over posts."]
                ]
            },
            {
                title: "Custom theme settings with custom",
                excerpt: "How to declare theme settings in package.json and read them as @custom values in templates.",
                authors: ["owner"],
                featured: true,
                lead: "Custom theme settings give editors knobs in Ghost Admin without touching code. Starter-kit uses five of them for contact details and a banner.",
                points: [
                    "Declare each setting under config.custom in package.json with a type, default and description.",
                    "Read the value in a template as @custom.key.",
                    "Types include text, boolean, select, color and image.",
                    "Keep the list short; every setting is a decision someone has to make."
                ],
                takeaway: "If a value changes per site, make it a custom setting. If it changes per post, it belongs in the post.",
                blocks: [
                    ["code", "json", "{\n  \"config\": {\n    \"custom\": {\n      \"contact_email\": {\n        \"type\": \"text\",\n        \"default\": \"\",\n        \"description\": \"Email address shown in the footer.\"\n      }\n    }\n  }\n}"],
                    ["p", `In the footer: <code>{{@custom.contact_email}}</code> renders the value, if any.`]
                ]
            },
            {
                title: "Why Ghost themes still do not need a JavaScript framework",
                excerpt: "The case for progressive enhancement on a publishing platform, and what vanilla ES modules cover on their own.",
                authors: ["owner"],
                lead: "Most of a publication is text. A framework adds a build step, a hydration pass and a lot of JavaScript to render what the server already rendered.",
                points: [
                    "Handlebars templates run on the server and output HTML immediately.",
                    "Small ES modules handle menus, dialogs and toggles in a few kilobytes.",
                    "Browser support for modern JavaScript and CSS is good enough for a no-build setup.",
                    "The less JavaScript you ship, the less can break in unusual environments."
                ],
                takeaway: "Reach for a framework when you are building an application. A publication is one of the last places you need one.",
                blocks: [
                    ["quote", "The fastest JavaScript is the JavaScript you did not ship."]
                ]
            },
            {
                title: "Routing, pagination and the get helper",
                excerpt: "How collection routes paginate posts and how the get helper fetches extra content in a template.",
                authors: ["owner"],
                lead: "The index, tag and author templates receive a page of posts and pagination metadata. Anything else has to be fetched with the get helper.",
                points: [
                    "posts_per_page in package.json sets the page size for collections.",
                    "{{pagination}} renders previous and next links from the built-in context.",
                    "{{#get ... limit=\"@config.posts_per_page\"}} reads the configured page size.",
                    "The get helper cannot paginate on its own; keep its limits small."
                ],
                takeaway: "Use collection routes for browsing and the get helper for a handful of highlighted items.",
                blocks: [
                    ["code", "handlebars", "{{#get \"posts\" include=\"authors,tags\" limit=\"@config.posts_per_page\"}}\n  {{#foreach posts}}{{> \"post-card\"}}{{/foreach}}\n{{/get}}"]
                ]
            },
            {
                title: "Theme validation with gscan",
                excerpt: "What gscan checks, why it matters, and how to run it on a folder or on the zip you plan to upload.",
                authors: ["layla"],
                lead: "gscan is Ghost's linter for themes. It catches missing templates, invalid helpers and deprecated patterns before the theme market or Ghost do.",
                points: [
                    "Run gscan in the theme folder with npm run scan.",
                    "Errors will stop uploads; warnings point at things worth fixing.",
                    "New in Ghost 6, gscan understands partials provided by vendor code and reports them correctly.",
                    "Run it on the zip too, because that is the file Ghost actually installs."
                ],
                takeaway: "Make a clean gscan run part of every release. It takes seconds and catches real mistakes.",
                blocks: [
                    ["p", "Starter-kit wires gscan into npm scripts: npm run scan for the folder and npm run scan:zip for the packaged archive."]
                ]
            },
            {
                title: "Packaging and releasing a Ghost theme",
                excerpt: "How to build the theme zip, what to exclude from it, and a simple release checklist that keeps shipping boring.",
                authors: ["owner"],
                visibility: "paid",
                lead: "A Ghost theme is installed from a zip file. A small release script makes the archive reproducible and keeps junk out of it.",
                points: [
                    "The archive root must contain package.json and the templates, not a wrapping folder.",
                    "Exclude local exports, backups, node_modules and anything else that is not part of the theme.",
                    "Bump the version in package.json, validate the zip with gscan and upload it to Ghost Admin.",
                    "If your theme uses vendor code from another package, copy it in before zipping."
                ],
                takeaway: "A release script that does the same thing every time is worth more than a long checklist.",
                blocks: [
                    ["code", "json", "{\n  \"themeZip\": {\n    \"exclude\": [\"**/*.ghost.*.json\", \"**/backups/**\"]\n  }\n}"],
                    ["p", "This repository zips themes with a small Node script driven by package.json, then validates the archive it produced."]
                ]
            },
            {
                title: "Translating a Ghost theme",
                excerpt: "How the theme translation helper and locale files work, and a few practical tips for writing translatable strings.",
                authors: ["noor"],
                visibility: "members",
                lead: "Ghost themes can translate their interface strings with JSON files under locales. Content stays in the language you write it in, but menus and buttons can change.",
                points: [
                    "Each locale file is a JSON object of source strings and their translations.",
                    "Wrap interface text in the translation helper with a fallback string.",
                    "Strings inside attributes and aria labels deserve translating too.",
                    "Keep sentences short so translations stay readable at any sidebar width."
                ],
                takeaway: "Extract strings into the helper as you write the template; going back to translate a theme later is much more work.",
                blocks: [
                    ["code", "handlebars", "<button type=\"button\" aria-label=\"{{t \"Close menu\"}}\">{{t \"Close menu\"}}</button>"]
                ]
            },
            {
                title: "Building page templates without a page builder",
                excerpt: "When a custom page template is worth writing by hand, and how to keep one small and reusable.",
                authors: ["samira"],
                lead: "Some pages need more structure than a free-form body: a contact layout, a pricing table, an offline page. A custom template fits that bill.",
                points: [
                    "Name the file custom-something.hbs and it appears in the template picker for pages and posts.",
                    "Keep page copy in the page body where an editor can change it, and only hard-code structure.",
                    "Use custom theme settings for the bits editors must change without a template edit.",
                    "Avoid one template per page; reuse them where you can."
                ],
                takeaway: "A good custom template is mostly empty, with placeholders where the page content goes.",
                blocks: [
                    ["p", `Starter-kit ships <a href="/designing-the-offline-page/">custom-offline.hbs</a> as an example. It is tiny on purpose.`]
                ]
            }
        ]
    },
    {
        key: "pwa",
        tag: "progressive-web-apps",
        pointsTitle: "Key ideas",
        posts: [
            {
                title: "What makes a Ghost site installable",
                excerpt: "The browser criteria for an installable web app and what a Ghost theme has to provide to meet them.",
                authors: ["owner"],
                lead: "Browsers are picky about what counts as an installable app. The good news is that the requirements are small and a Ghost theme can meet all of them.",
                points: [
                    "A web app manifest with a name, icons and a start URL.",
                    "A service worker controlling the pages, which enables offline behaviour.",
                    "Served over HTTPS, which Ghost sites already are.",
                    "An icon of at least 192 and 512 pixels, so the installed app has a proper shelf icon."
                ],
                takeaway: "Meet the criteria, then test from a real phone browser menu: the install option is the only acceptance test that matters.",
                blocks: [
                    ["p", "Starter-kit ships a manifest at app.webmanifest inside the theme, which Ghost serves from the theme root."]
                ]
            },
            {
                title: "A safe service worker for Ghost",
                excerpt: "The caching strategy starter-kit uses: network first for pages, cache first for versioned assets and a careful bypass list.",
                authors: ["owner"],
                featured: true,
                lead: "A service worker can make a site faster and offline-friendly, or it can serve stale content to signed-in members. The difference is in what it caches.",
                points: [
                    "Pages use network first and fall back to a cached copy and then the offline page.",
                    "Versioned assets under /assets/ with a hash query string use cache first.",
                    "Never cache /ghost, /members, portal screens, previews or checkout.",
                    "Skip caching private or no-store responses and anything from another origin.",
                    "Bump the cache version string when the worker changes to drop old caches."
                ],
                takeaway: "When in doubt, do not cache it. Pages that are never cached still work fine; pages that leak a member preview do not.",
                blocks: [
                    ["code", "js", "const VERSION = \"v5\";\n\nimportScripts(\`/assets/js/vendor/ghost-pwa/sw-core.js?v=\${VERSION}\`);\n\nself.GhostPWA.start({\n    prefix: \"starter-kit\",\n    version: VERSION,\n    offlineUrl: \"/offline/\",\n    precache: [\n        \"/app.webmanifest\",\n        \"/assets/css/screen.css\",\n        \"/assets/js/application.mjs\"\n    ]\n});"],
                    ["callout", "💡", "The shared worker core is a classic script on purpose: Firefox does not support module service workers yet.", "blue"]
                ]
            },
            {
                title: "What never to cache on a membership site",
                excerpt: "The URLs and responses a service worker must leave alone on a Ghost site with members, comments and a portal.",
                authors: ["owner"],
                lead: "Caching is where a well-meaning service worker turns into a support ticket: a member opens the app and sees a colleague's account screen.",
                points: [
                    "Member content is personalised: a cached copy can outlive the session it was rendered for.",
                    "Portal screens and account pages live under fragments and paths that must always hit the network.",
                    "Stripe, checkout and gift links are session-specific.",
                    "Any response carrying a no-store or private cache header must be skipped."
                ],
                takeaway: "Let the network own anything that is personal or plaintext-sensitive. Cache only what is the same for every visitor.",
                blocks: [
                    ["p", "The shared worker core keeps a bypass list for these paths and checks response cache headers before storing anything."]
                ]
            },
            {
                title: "Designing the offline page",
                excerpt: "What a useful offline page says, how to make it part of the navigation and how to test it without breaking your site.",
                authors: ["noor"],
                lead: "The offline page is the only screen a visitor sees when the network is gone, so it should read like part of the site rather than an error.",
                points: [
                    "Say plainly that the visitor is offline and that the page will work again once they reconnect.",
                    "Keep it small, include the site header and a link to the home page.",
                    "Point the service worker at the page with an offline URL setting.",
                    "Test it with DevTools throttling or airplane mode after one visit, so the page is cached."
                ],
                takeaway: "A one-line apology is better than a blank screen; a short friendly sentence is better still.",
                blocks: [
                    ["p", `The offline page in this demo lives at <a href="/offline/">/offline/</a> and is the target of the starter-kit service worker.`]
                ]
            },
            {
                title: "Update prompts without reloading mid-read",
                excerpt: "How to show a small update bar when a new version of the theme is deployed, instead of forcing a reload.",
                authors: ["owner"],
                lead: "When a new service worker is installed, the visitor can keep reading the current page and decide when to refresh.",
                points: [
                    "The registration module looks for a waiting worker after load.",
                    "A small bar at the bottom of the page tells the visitor that an update is ready.",
                    "Clicking the bar activates the new worker and reloads once.",
                    "Never force a reload while a form is half filled or an article is being read."
                ],
                takeaway: "An update is a suggestion, not an interruption.",
                blocks: [
                    ["p", `The registration helper in the shared PWA package exposes an update callback; starter-kit uses it to show the refresh bar described above.`]
                ]
            },
            {
                title: "Web app manifests that pass the install criteria",
                excerpt: "The fields a manifest really needs, plus the display overrides and shortcuts that make an installed Ghost site feel at home.",
                authors: ["omar"],
                lead: "A manifest is a small JSON file that tells the browser how the installed app should look and behave.",
                points: [
                    "Set name and short_name, id and start_url, and a scope.",
                    "List icons with pixel sizes; include a maskable icon for Android.",
                    "Set display to standalone and add display_override for newer browsers.",
                    "Add theme_color and background_color to match the site's palette."
                ],
                takeaway: "Copy a working manifest, change the name, colours and icons, and run one Lighthouse install check to confirm.",
                blocks: [
                    ["code", "json", "{\n  \"name\": \"Starter Kit\",\n  \"short_name\": \"Starter\",\n  \"id\": \"./?launcher=homescreen\",\n  \"start_url\": \"./?launcher=homescreen\",\n  \"scope\": \"./\",\n  \"display\": \"standalone\",\n  \"icons\": [\n    { \"src\": \"assets/images/android/android-launchericon-192-192.png\", \"sizes\": \"192x192\" }\n  ]\n}"]
                ]
            },
            {
                title: "Icons, splash screens and the install button",
                excerpt: "Where the icons live, how to generate the full set and how the theme decides whether to show an install button.",
                authors: ["omar"],
                lead: "An installed app needs icons at several sizes, for phones, desktops and the splash screen while it starts.",
                points: [
                    "Generate the full icon set from one high-resolution source image.",
                    "Reference each size in the manifest; keep the files in assets/images so the theme is self-contained.",
                    "The install button is shown only when the browser offers an install prompt.",
                    "Provide a short hint elsewhere for people whose browser has no button."
                ],
                takeaway: "Do not fight the browser over installing. Offer the button when you can, and a short instruction for everyone else.",
                blocks: [
                    ["p", "Starter-kit hides the install button until the browser fires its before-install prompt event, so it never shows a dead control."]
                ]
            },
            {
                title: "Testing your service worker without surprises",
                excerpt: "A practical routine for testing updates, offline behaviour and cache cleanup on a Ghost site.",
                authors: ["layla"],
                visibility: "members",
                lead: "Service workers fail in surprising ways, mostly because of caching you did not notice. A short, repeatable test routine catches almost everything.",
                points: [
                    "Test in a fresh profile or after clearing site data, so an old worker does not mask the new one.",
                    "Change a page, reload twice and confirm the visitor sees fresh content.",
                    "Go offline and check that visited pages and the offline page still load.",
                    "Bump the version string, deploy and confirm old caches are deleted on activation."
                ],
                takeaway: "Test the update path as often as the first install. Most bugs live there.",
                blocks: [
                    ["p", "In DevTools, the Application tab shows the active worker, the caches it owns and a button to send the update check immediately."]
                ]
            },
            {
                title: "Push notifications versus a simple installable site",
                excerpt: "Whether a small publication needs web push at all, and the simpler alternatives that keep readers coming back.",
                authors: ["samira"],
                lead: "Web push is powerful and fiddly: it needs a provider, permission prompts and careful segmentation. For most small sites, email does the same job better.",
                points: [
                    "Push permission prompts are easy to get wrong and hard to recover from a decline.",
                    "Email newsletters already reach readers with Ghost's built-in tools.",
                    "An installable app with an offline page is a better first step than notifications.",
                    "Add push only if you have a clear, frequent reason to interrupt someone."
                ],
                takeaway: "Notifications are a privilege. Earn it with a subscription first.",
                blocks: [
                    ["quote", "A notification is an interruption you asked for. Treat it like one."]
                ]
            },
            {
                title: "Progressive enhancement when JavaScript fails",
                excerpt: "What still works on starter-kit with scripts blocked, slow or broken, and how to keep that true.",
                authors: ["noor"],
                lead: "Progressive enhancement means the site works without JavaScript and works better with it. A Ghost theme is well placed to do this because templates render HTML first.",
                points: [
                    "Navigation, search and the member portal can all be plain links and forms at their core.",
                    "Dialogs and menus should be usable, or at least readable, without enhanced behaviour.",
                    "Test with scripts disabled at the browser level, not only with a slow network.",
                    "Treat every script failure as a cosmetic loss rather than a blank page."
                ],
                takeaway: "If a page needs JavaScript to show its text, something has gone wrong before you started the script.",
                blocks: [
                    ["p", "The menu opens and closes with a checkbox-free button pattern; the enhancement is the animation and the focus handling, not the navigation itself."]
                ]
            }
        ]
    },
    {
        key: "performance",
        tag: "performance",
        pointsTitle: "What matters most",
        posts: [
            {
                title: "Core Web Vitals for content sites",
                excerpt: "Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift explained for a publication rather than an app.",
                authors: ["owner"],
                lead: "Core Web Vitals measure what a reader feels: does the page appear quickly, respond when touched and stay still while it loads.",
                points: [
                    "Largest Contentful Paint is usually your hero image or headline. Prioritise that one image and defer everything else.",
                    "Interaction to Next Paint is mostly hurt by long JavaScript tasks; ship less JavaScript.",
                    "Cumulative Layout Shift comes from images and embeds without reserved space. Always set width and height."
                ],
                takeaway: "Measure on a phone-sized throttled profile. Fast on a laptop tells you very little about real reading conditions.",
                blocks: [
                    ["p", `Starter-kit reserves space for images with width and height attributes and lazy-loads everything below the fold; the hero image is the exception.`]
                ]
            },
            {
                title: "Font loading that does not flash",
                excerpt: "How to avoid invisible text and layout jumps when a custom font loads, using font-display and sensible fallbacks.",
                authors: ["owner"],
                lead: "A custom font can make a site feel finished, or it can flash, jump and block reading. A few lines of CSS decide which.",
                points: [
                    "Use font-display: swap so text is visible immediately in a fallback font.",
                    "Match fallback font metrics closely to reduce the reflow when the real font arrives.",
                    "Preload only the weights you actually use above the fold.",
                    "Self-host fonts and set a long cache; do not rely on a third-party loader."
                ],
                takeaway: "If a font needs a script to load, it is probably costing more than it brings.",
                blocks: [
                    ["code", "css", "@font-face {\n  font-family: \"Theme Sans\";\n  src: url(\"../fonts/theme-sans.woff2\") format(\"woff2\");\n  font-display: swap;\n  font-weight: 400 700;\n}"],
                    ["p", "Ghost exposes its font stacks as CSS variables, which lets a theme fall back to the platform fonts gracefully."]
                ]
            },
            {
                title: "Images: sizes, srcset and lazy loading",
                excerpt: "How to serve the right image file to every screen size, and when not to lazy-load.",
                authors: ["noor"],
                featured: true,
                lead: "Images are usually the heaviest part of a post, and the easiest to improve. Let the browser choose the right file with srcset and sizes.",
                points: [
                    "Build a srcset from the theme's image sizes and describe the rendered width in sizes.",
                    "Lazy-load images below the fold; never lazy-load the hero image.",
                    "Set width and height so the layout does not shift while the image downloads.",
                    "Use fetchpriority high for the single image at the top of the page."
                ],
                takeaway: "One image deserves priority, everything else can wait. That one decision moves Largest Contentful Paint the most.",
                blocks: [
                    ["code", "handlebars", "<img\n  srcset=\"{{img_url feature_image size='s'}} 300w,\n          {{img_url feature_image size='m'}} 600w,\n          {{img_url feature_image size='l'}} 1000w,\n          {{img_url feature_image size='xl'}} 2000w\"\n  sizes=\"(min-width: 1200px) 900px, 92vw\"\n  src=\"{{img_url feature_image size='l'}}\"\n  alt=\"{{title}}\"\n  loading=\"lazy\"\n/>"]
                ]
            },
            {
                title: "Caching assets with versioned URLs",
                excerpt: "Why adding a version string to a theme asset URL lets you cache it for a year, and how the asset helper does it.",
                authors: ["owner"],
                lead: "A theme asset with no version string is either cached too briefly or too long. The fix is a content hash in the URL.",
                points: [
                    "Use the asset helper for scripts and stylesheets: it appends a version based on the file contents.",
                    "Serve versioned assets with a long cache lifetime; a new file means a new URL.",
                    "Unversioned files such as imported component styles can hit the long cache too, so import them through the built file.",
                    "When in doubt, deploy with a bumped query string before changing the cache policy."
                ],
                takeaway: "Give every asset a unique URL and cache it forever. That is the whole strategy.",
                blocks: [
                    ["p", `Starter-kit loads its modules and stylesheets through the asset helper, so each release busts only the files that changed.`]
                ]
            },
            {
                title: "Measuring with Lighthouse without chasing scores",
                excerpt: "How to use Lighthouse and WebPageTest as diagnostics rather than report cards, and which numbers are worth watching.",
                authors: ["layla"],
                lead: "Lighthouse is a great diagnostic tool and a terrible scoreboard. Chasing a perfect score is a fast route to pointless work.",
                points: [
                    "Run it in an incognito window with no extensions, on the production build.",
                    "Read the opportunities list, not just the big number.",
                    "Compare before and after your change, on the same connection profile.",
                    "Watch real-user metrics if you have them; lab scores are a rough proxy."
                ],
                takeaway: "Ask what the report is telling you, not whether the score is green.",
                blocks: [
                    ["p", "A cold cache on a throttled laptop will always look worse than the site feels in practice. Use it to find the biggest item each time."]
                ]
            },
            {
                title: "Critical CSS and why less JavaScript wins",
                excerpt: "A short argument for shipping one small stylesheet and almost no script, with a note on when inlining CSS is worth it.",
                authors: ["owner"],
                lead: "Every extra script delays the moment a reader sees text. On a publication, that moment matters more than almost any feature.",
                points: [
                    "One small stylesheet in the head beats a cascade of render-blocking requests.",
                    "Inline critical CSS only when the full stylesheet is large; otherwise keep it simple.",
                    "Defer all scripts and keep the theme code in ES modules that do one thing each.",
                    "Audit dependencies: a date picker or carousel library is rarely worth its weight."
                ],
                takeaway: "Performance work on a content site is mostly subtraction.",
                blocks: [
                    ["callout", "✂️", "Before adding a dependency, ask what it does that twenty lines of plain JavaScript cannot.", "blue"]
                ]
            },
            {
                title: "Preconnect, preload and the right priorities",
                excerpt: "What preconnect, dns-prefetch, preload and prefetch actually do, and how to avoid loading things twice.",
                authors: ["omar"],
                lead: "Resource hints tell the browser what to do before it sees the markup that needs it. Used sparingly, they help; used everywhere, they compete.",
                points: [
                    "Preconnect opens a connection to an important origin such as a CDN or font host.",
                    "Preload immediately fetches one critical resource; it is best reserved for the hero image or a font.",
                    "Prefetch fetches something the visitor may need on the next page, at low priority.",
                    "Never preload a resource whose URL will be discovered and requested again with a cache-busting query."
                ],
                takeaway: "One preconnect and one preload is usually the right budget for a small theme.",
                blocks: [
                    ["p", "Ghost's own head output already adds hints for the image CDN when configured, so check the rendered head before adding more."]
                ]
            },
            {
                title: "Database and server settings for small Ghost sites",
                excerpt: "Practical settings for a modest Ghost install: SQLite versus MySQL, process managers, logging and backups.",
                authors: ["omar"],
                lead: "A small publication does not need a cluster. A single well-configured Ghost process with sensible backups handles a surprising amount of traffic.",
                points: [
                    "SQLite is fine for small sites; move to MySQL when you need concurrent writers or replication.",
                    "Run Ghost under the CLI's process manager so it restarts after a reboot.",
                    "Keep log files rotated and check the error log after deploys.",
                    "Automate database and content backups, and test restoring them once in a while."
                ],
                takeaway: "Reliability beats tuning. A boring install with good backups is a performance feature.",
                blocks: [
                    ["p", "Ghost's logging settings are in the instance config file; file transports grow quickly unless you rotate them."]
                ]
            },
            {
                title: "Serving images from a CDN",
                excerpt: "When to add an image CDN in front of Ghost, how to configure the storage adapter and what changes in the theme.",
                authors: ["samira"],
                lead: "A CDN for images offloads resizing and serving, and can cut latency for readers far from your server.",
                points: [
                    "Ghost can store and serve images through a configured image CDN.",
                    "Once configured, img_url points at the CDN without theme changes.",
                    "Check that the CDN supports the resizing parameters Ghost generates.",
                    "Exclude the CDN from your service worker's cache or ensure responses are cache-safe."
                ],
                takeaway: "If your visitors are near your server and images are small, the built-in resizing is often enough.",
                blocks: [
                    ["p", "An external feature image URL, as used across this demo, is served as-is and is a simple way to test a CDN without changing Ghost settings."]
                ]
            },
            {
                title: "Performance budgets for a side project",
                excerpt: "How to set a small performance budget you will actually keep, and where to spend it.",
                authors: ["layla"],
                lead: "A budget turns performance from a vague ambition into a pass or fail. On a side project, the budget should be tiny and easy to check.",
                points: [
                    "Pick two numbers to watch: page weight and total blocking time for the front page.",
                    "Write them down where you will see them when you add a feature.",
                    "Check the home page and a long post before each release.",
                    "When the budget is blown, remove something before adding the next thing."
                ],
                takeaway: "The best budget is the one you can check in thirty seconds with no extra tooling.",
                blocks: [
                    ["ul", ["Home page under 150 KB of compressed HTML, CSS and JavaScript before images", "No single JavaScript task longer than 50 ms", "Hero image under 150 KB", "Total blocking time under 200 ms on a throttled phone"]]
                ]
            }
        ]
    }
];
