/*
  tools/demo/posts-en.mjs: the 100 English demo posts for starter-kit.

  Each group becomes one tag; each post is plain data that index.mjs turns into
  Ghost HTML. Keep the facts about starter-kit in step with the theme.

  Post fields:
    title, excerpt, authors (keys from site-en.mjs), slug (only when the title is
    not in Latin letters), featured (true), visibility ("members" | "paid"),
    image (false for none), caption (of the feature image), lead (HTML),
    points (HTML strings), takeaway (HTML), blocks (see cards.mjs),
    essential (true: also included in small sets).
*/

export const posts = [
    {
        key: "showcase",
        tag: "starter-kit",
        pointsTitle: "What this demonstrates",
        posts: [
            {
                title: "Every Ghost editor card, demonstrated",
                excerpt: "A single post that uses every Ghost editor card and text style, so you can see how the theme styles each one.",
                authors: ["owner"],
                featured: true,
                essential: true,
                caption: "A demo image from picsum.photos",
                lead: `This post exists to show you every card the Ghost editor can produce, styled by the theme of <a href="/about/">this site</a>. Scroll through it when you are styling a new theme, or use it as a reference when you write your own posts.`,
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
                    ["button", "About this site", "/about/"],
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
                    ["audio", "https://mdn.github.io/shared-assets/audio/t-rex-roar.mp3", "A short audio card"],
                    ["h2", "File and product"],
                    ["file", {
                        href: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                        title: "Sample PDF",
                        caption: "A small test file you can download",
                        fileName: "sample.pdf",
                        fileSize: "13 KB"
                    }],
                    ["product", {
                        title: "A sample product",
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
                        buttonText: "About this site",
                        buttonUrl: "/about/",
                        image: "https://picsum.photos/seed/showcase-header/1600/600"
                    }],
                    ["html", "<table style=\"border-collapse: collapse; width: 100%;\"><thead><tr><th style=\"border: 1px solid #999; padding: 8px; text-align: left;\">Card</th><th style=\"border: 1px solid #999; padding: 8px; text-align: left;\">Use it for</th></tr></thead><tbody><tr><td style=\"border: 1px solid #999; padding: 8px;\">Callout</td><td style=\"border: 1px solid #999; padding: 8px;\">Tips and warnings</td></tr><tr><td style=\"border: 1px solid #999; padding: 8px;\">Toggle</td><td style=\"border: 1px solid #999; padding: 8px;\">FAQs and extra detail</td></tr><tr><td style=\"border: 1px solid #999; padding: 8px;\">Header</td><td style=\"border: 1px solid #999; padding: 8px;\">Chapter breaks</td></tr></tbody></table>"],
                    ["h2", "Signup card"],
                    ["signup", {
                        header: "Enjoying the posts?",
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
                    "Install the site as an app with the Install button in the menu. On an iPhone, open the Share menu and choose Add to Home Screen.",
                    "Open the installed app, turn on airplane mode and keep reading the pages you have visited. A page you have not visited shows the <a href=\"/designing-the-offline-page/\">offline page</a>.",
                    "Switch between light and dark with the moon button and reload: the choice is remembered.",
                    "Use the search button in the header to find a post by title.",
                    "Open a members-only post while signed out to see the preview, then create a free account and read the rest.",
                    "Visit a tag page and an author page, then follow Older posts at the bottom of the home page.",
                    "Check the parts of the home page: hero, feature cards, featured post, latest posts and the sign-up band.",
                    "Read Every Ghost editor card, demonstrated, to see all card styles in one place.",
                    "Make the window as narrow as a phone and watch the navigation move into the menu button.",
                    "Open the Arabic posts to see a page switch to right-to-left."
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
                    "Templates: default, home, index, post, page, tag, author, page-offline, error, error-404 and custom-helpers.",
                    "Partials: one file for each part, such as the hero, feature cards, post card, sign-up band, footer and icons.",
                    "Assets: one stylesheet, one script, the fonts and the app icons.",
                    "App files: a web app manifest and a service worker that uses the shared Ghost PWA package.",
                    "package.json: posts per page, image sizes and the settings editors see in Ghost Admin."
                ],
                takeaway: "Copy the folder, rename it, update package.json, and you have a new theme that already works as an app.",
                blocks: [
                    ["h2", "The folder tree"],
                    ["code", "text", "starter-kit/\n  default.hbs\n  home.hbs\n  index.hbs\n  post.hbs\n  page.hbs\n  page-offline.hbs\n  tag.hbs\n  author.hbs\n  custom-helpers.hbs\n  error.hbs\n  error-404.hbs\n  package.json\n  app.webmanifest\n  service-worker.mjs\n  partials/\n  locales/\n  assets/\n    css/screen.css\n    fonts/\n    images/\n    js/application.mjs"],
                    ["p", `The files are checked by <a href="/theme-validation-with-gscan/">gscan</a>, so a missing template or an unknown helper shows up before you upload the theme.`]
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
                    ["p", "The theme does not hide anything itself. Ghost decides what a visitor may read and passes the post to the template with an access flag. When access is false, the content helper shows the message in <code>partials/content-cta.hbs</code> instead of the hidden part."],
                    ["callout", "🔐", "Try it: open a members-only post in a private window. The introduction stays visible and the rest is replaced by a signup prompt.", "blue"],
                    ["p", `The paywall card in the editor compiles to a special comment in the HTML. Ghost cuts the rendered post at that point for visitors without access, which is why the introduction must come before it.`]
                ]
            },
            {
                title: "Dark mode, navigation and the app installer",
                excerpt: "The small interface pieces starter-kit ships with: a light and dark switch, a menu for small screens and an install button.",
                authors: ["omar"],
                lead: "Beyond the templates, starter-kit has one short script that handles the interface details visitors notice.",
                points: [
                    "The moon button switches between light and dark and remembers the choice. The first visit follows the visitor's device, unless the site sets its own default.",
                    "The menu button shows the navigation on small screens, so the header always stays on one line.",
                    "Chrome and Edge on computers draw their own install button through the <code>&lt;install&gt;</code> element. Other browsers get the theme's button once they are ready to install.",
                    "iPhone and iPad visitors see a one-time tip about Add to Home Screen, because those devices have no install button."
                ],
                takeaway: "Each behaviour is a short, labelled block in application.mjs, so a new theme can keep the ones it wants and delete the rest.",
                blocks: [
                    ["p", "The buttons in the header share one pattern: a data-action attribute names what the button does, and the script looks for that name. If a template leaves a button out, the rest keeps working."]
                ]
            },
            {
                title: "Search, comments and recommendations",
                excerpt: "How starter-kit integrates Ghost's built-in search, native comments and recommendations without extra services.",
                authors: ["samira"],
                lead: "Ghost bundles several features that used to need third-party embeds. Starter-kit turns them on with a few lines of template code, and Ghost adds the scripts it needs.",
                points: [
                    "Search opens from any button with the data-ghost-search attribute, such as the one in the header.",
                    "Comments use the native comments helper, gated by the site's comments setting and the post's visibility.",
                    "Recommendations are an optional part. Switch them on in Ghost Admin, then take one line out of its comment in home.hbs."
                ],
                takeaway: "Less third-party JavaScript means less to break, less to block and a faster page for readers.",
                blocks: [
                    ["p", `<code>{{recommendations}}</code> shows each site with its icon and description. The design is in <code>partials/recommendations.hbs</code>.`]
                ]
            },
            {
                title: "A tour of the home page sections",
                excerpt: "What each part of starter-kit's home page shows and where its content comes from.",
                authors: ["owner"],
                lead: "The home page is a stack of simple parts. Most are one line in home.hbs, so you can reorder or delete them.",
                points: [
                    "Hero: the site's title, description and cover image. A setting puts the text beside the image or over it.",
                    "Feature cards: up to four pages with the internal tag #feature. The title and excerpt of each page become a card.",
                    "Featured: the newest featured post, as one large card.",
                    "Latest posts: the newest posts, with a link to older ones.",
                    "Sign-up band: a newsletter form for visitors, and account links for members.",
                    "Optional parts: tags, membership plans and recommended sites, switched off until a site needs them."
                ],
                takeaway: "Read home.hbs from top to bottom once. It is short, and every part can be moved into another theme.",
                blocks: [
                    ["p", `Nothing on the page is fixed text. If a part has nothing to show, such as feature cards on a new site, it does not appear at all.`]
                ]
            },
            {
                title: "The road ahead for the starter kit",
                excerpt: "What the theme aims for as it grows, and what will stay deliberately simple.",
                authors: ["owner"],
                featured: true,
                lead: "The starter kit is meant to stay small, so most of the work ahead is about keeping it current and easy to copy.",
                points: [
                    "Follow each Ghost release, and add new features as optional parts.",
                    "Keep the shared code in packages, so a fix reaches every theme that uses it.",
                    "Give Arabic and English the same care, in the design and in the demo content.",
                    "Keep the settings for a new client in one place, at the top of the stylesheet.",
                    "Stay free of frameworks: no build step is needed to edit a template."
                ],
                takeaway: "If a feature cannot be explained in a sentence and deleted in a minute, it belongs in a client's theme, not in the starter kit.",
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
                lead: "Custom theme settings give editors knobs in Ghost Admin without touching code. Starter-kit uses them for contact details, the top of the home page, the default colours and the language button.",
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
                lead: "gscan is Ghost's linter for themes. It catches missing templates, invalid helpers and deprecated patterns before Ghost does.",
                points: [
                    "Run gscan in the theme folder with npm run scan.",
                    "Errors will stop uploads; warnings point at things worth fixing.",
                    "If your partials come from a shared package, copy them in before you run gscan, or it reports them as missing.",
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
                    ["p", `Starter-kit ships custom-helpers.hbs as an example: a page that shows Ghost's helpers with live results. Its <a href="/designing-the-offline-page/">offline page</a> works differently: Ghost uses page-offline.hbs for the page whose address is /offline/, with nothing to select.`]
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
                    ["code", "js", "const VERSION = \"v1\";\n\nimportScripts(\`/assets/js/vendor/ghost-pwa/sw-core.js?v=\${VERSION}\`);\n\nself.GhostPWA.start({\n    prefix: \"starter-kit\",\n    version: VERSION,\n    offlineUrl: \"/offline/\",\n    precache: [\n        \"/app.webmanifest\",\n        \"/assets/css/screen.css\",\n        \"/assets/js/application.mjs\"\n    ]\n});"],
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
                    ["code", "json", "{\n  \"id\": \"/\",\n  \"name\": \"Starter Kit\",\n  \"short_name\": \"Starter\",\n  \"start_url\": \"/?source=pwa\",\n  \"scope\": \"/\",\n  \"display\": \"standalone\",\n  \"icons\": [\n    { \"src\": \"/assets/images/android/android-launchericon-192-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" }\n  ],\n  \"shortcuts\": [\n    { \"name\": \"Latest posts\", \"url\": \"/#latest\" }\n  ]\n}"]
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
                    "Use the browser's own install button where it has one, and show yours only when the browser is ready to install.",
                    "Provide a short hint elsewhere for people whose browser has no button."
                ],
                takeaway: "Do not fight the browser over installing. Offer the button when you can, and a short instruction for everyone else.",
                blocks: [
                    ["p", "Starter-kit uses the <code>&lt;install&gt;</code> element where the browser supports it. Elsewhere its own button stays hidden until the browser says the site can be installed, so nobody sees a button that does nothing."]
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
                    ["p", `Starter-kit reserves space for card images with a fixed shape in the CSS and loads them only when needed. The hero and the main image of a post load first.`]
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
    },
    {
        key: "accessibility",
        tag: "accessibility",
        pointsTitle: "Key points",
        posts: [
            {
                title: "Semantic HTML is the best ARIA",
                excerpt: "Why the right element beats a pile of ARIA attributes, and the handful of rules worth remembering.",
                authors: ["noor"],
                lead: "The first accessibility rule is to use the element that already does the job. A button is a button, a heading is a heading, and a list is a list.",
                points: [
                    "Use real buttons for actions and real links for destinations.",
                    "Keep exactly one h1 per page and do not skip heading levels.",
                    "Use landmarks: header, nav, main, aside, footer.",
                    "Add ARIA only when no native element fits, and never to contradict one."
                ],
                takeaway: "If you find yourself adding role=\"button\" to a div, stop and use a button.",
                blocks: [
                    ["quote", "No ARIA is better than bad ARIA."],
                    ["p", "Starter-kit's templates use landmarks throughout, and the menu is a real list of links inside nav."]
                ]
            },
            {
                title: "Dialogs, focus and keyboard traps",
                excerpt: "How the native dialog element handles focus, Escape and the backdrop, and where you still need care.",
                authors: ["noor"],
                featured: true,
                lead: "The native dialog element gives you focus management, Escape to close and a backdrop for free. What it does not give you is restraint.",
                points: [
                    "Open a dialog with showModal() so focus is trapped inside it.",
                    "Label it with aria-labelledby or aria-label.",
                    "Return focus to the button that opened it when it closes.",
                    "Use Escape and a close button; never trap the keyboard without an exit."
                ],
                takeaway: "Every dialog should have a visible way out and a name that screen readers announce.",
                blocks: [
                    ["code", "js", "const dialog = document.querySelector(\"#cookies\");\ndialog.showModal();\n\n// on close\nopener?.focus();"]
                ]
            },
            {
                title: "Colour contrast for light and dark themes",
                excerpt: "The contrast ratios that matter, how to check them and how dark mode changes the problem.",
                authors: ["layla"],
                lead: "Colour is the most visible accessibility decision. Text has to be readable even for people with low vision or a cheap screen in daylight.",
                points: [
                    "Aim for at least 4.5 to 1 for body text and 3 to 1 for large text.",
                    "Do not rely on colour alone to convey meaning.",
                    "Check hover, focus and disabled states, not just the resting state.",
                    "Design dark mode by choosing new values, not by inverting the light ones."
                ],
                takeaway: "A contrast checker takes seconds; guessing takes a complaint.",
                blocks: [
                    ["p", "Starter-kit defines its palette as CSS custom properties, so light and dark values sit next to each other and are easy to compare."]
                ]
            },
            {
                title: "Skip links, landmarks and heading order",
                excerpt: "The small structural habits that make a page navigable with a screen reader or a keyboard.",
                authors: ["noor"],
                lead: "Screen reader users navigate by headings and landmarks, not by scrolling. A few structural habits make a page usable for them.",
                points: [
                    "Add a skip link to the main content as the first focusable element.",
                    "Give each page one h1 and a logical heading outline.",
                    "Use main, nav and footer landmarks so readers can jump between them.",
                    "Give links descriptive text, not \"click here\"."
                ],
                takeaway: "Walking the page with only a keyboard for two minutes reveals most navigation problems.",
                blocks: [
                    ["p", "Tab through the home page: the skip link appears first, then the header controls, the navigation and the main sections."]
                ]
            },
            {
                title: "Alt text: how to write it well",
                excerpt: "What alt text is for, when an empty alt is correct, and how it differs from a caption.",
                authors: ["noor"],
                lead: "Alt text describes an image to someone who cannot see it. It is not a caption, not a keyword field and not always necessary.",
                points: [
                    "Describe what the image shows that the surrounding text does not.",
                    "Use alt=\"\" for purely decorative images so they are skipped.",
                    "Keep captions for context and credit; keep alt for the visual content.",
                    "Do not start with \"image of\" or \"picture of\"."
                ],
                takeaway: "If the image vanished and the text would still make sense, the alt is probably right.",
                blocks: [
                    ["p", `Every image card in this demo has alt text. In the theme templates, the feature image falls back to the post title when no alt is set.`]
                ]
            },
            {
                title: "Form labels, hints and error messages",
                excerpt: "How to build a form that tells people what is required and what went wrong, without colour alone.",
                authors: ["omar"],
                lead: "A form is where accessibility failures cost conversions. Labels, hints and error messages are the three things people need.",
                points: [
                    "Every input has a real label associated with it, not just a placeholder.",
                    "Mark required fields and say so in text, not only with an asterisk.",
                    "Put error messages next to the field and associate them with aria-describedby.",
                    "Do not disable the submit button for validation; explain the problem instead."
                ],
                takeaway: "Test your form with the keyboard only and with a screen reader once. It is uncomfortable and useful.",
                blocks: [
                    ["p", "The signup form on the home page uses real labels, a fieldset per group and polite live regions for status messages."]
                ]
            },
            {
                title: "Motion, reduced motion and prefers-contrast",
                excerpt: "How to respect the visitor's system preferences for animation and contrast with one CSS media query each.",
                authors: ["layla"],
                lead: "Some people get motion sick from animation, and some need higher contrast to read. Both preferences are available in CSS.",
                points: [
                    "Use prefers-reduced-motion to remove or shorten transitions.",
                    "Keep content visible before any animation runs, so a reduced-motion visitor loses nothing.",
                    "Use prefers-contrast when supported to strengthen borders and text.",
                    "Respect prefers-color-scheme for the initial theme."
                ],
                takeaway: "Preferences are the simplest accessibility win in CSS; there is no excuse not to honour them.",
                blocks: [
                    ["code", "css", "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}"]
                ]
            },
            {
                title: "Accessible navigation menus",
                excerpt: "How the menu button, the list of links and the focus states work together on small screens.",
                authors: ["omar"],
                lead: "Menus are where accessible patterns and visual design meet most awkwardly. A button that toggles a list is still the right pattern.",
                points: [
                    "Use button for the toggle, with aria-expanded and aria-controls.",
                    "Keep the links in the DOM and hide only their presentation.",
                    "Close the menu on Escape and return focus to the button.",
                    "Keep focus styles visible on dark and light backgrounds."
                ],
                takeaway: "A menu should never trap focus or hide the way back to the page.",
                blocks: [
                    ["p", "In starter-kit, the menu button carries aria-expanded and the navigation is a plain list of anchors."]
                ]
            },
            {
                title: "Testing with a keyboard, screen reader and zoom",
                excerpt: "A fifteen-minute accessibility check that anyone on a team can run before a release.",
                authors: ["samira"],
                visibility: "members",
                lead: "You do not need a certification to catch the big problems. A short, repeated check catches most of them.",
                points: [
                    "Tab through the page: every control is reachable and focus is visible.",
                    "Zoom to 200 percent: nothing is cut off or hidden behind a fixed element.",
                    "Turn on a screen reader for a minute: headings and landmarks are announced in a sensible order.",
                    "Run the automated axe check as a backstop, not as the whole test."
                ],
                takeaway: "Run the same fifteen minutes before each release, and write down what you found.",
                blocks: [
                    ["ul", ["Keyboard-only pass", "200 percent zoom pass", "Screen reader pass", "Automated checker pass"]]
                ]
            },
            {
                title: "Captions and transcripts for audio and video",
                excerpt: "How to make audio and video cards usable without sound, and what Ghost gives you out of the box.",
                authors: ["samira"],
                lead: "Video and audio on the web are not accessible by default. Captions, transcripts and visible controls make the difference.",
                points: [
                    "Provide captions for video and a transcript for audio and video alike.",
                    "Never autoplay sound.",
                    "Make sure the native controls are visible and keyboard operable.",
                    "Use the transcript to summarise the content for search as a bonus."
                ],
                takeaway: "A transcript helps more people than you think: commuters, readers in a quiet room and search engines.",
                blocks: [
                    ["p", "The audio and video cards in the kitchen-sink post use standard elements with native controls."]
                ]
            }
        ]
    },
    {
        key: "design-css",
        tag: "design-css",
        pointsTitle: "Key ideas",
        posts: [
            {
                title: "A small design system in plain CSS",
                excerpt: "Tokens, components and utility classes without a framework: how starter-kit organises its stylesheet.",
                authors: ["layla"],
                lead: "A design system does not require a library. CSS custom properties, clear sections and a short naming convention go a long way.",
                points: [
                    "Define colours, spacing and radii as custom properties on the root element.",
                    "Group the rules into numbered sections, so anyone can find the part they need.",
                    "Name classes by what they look like or do, not by the page they appear on.",
                    "Keep specificity flat; one class per element is usually enough."
                ],
                takeaway: "A design system is a small set of decisions written down and reused, not a catalogue of components.",
                blocks: [
                    ["code", "css", ":root {\n  --color-text: #1b1b22;\n  --color-bg: #ffffff;\n  --space-s: 0.5rem;\n  --radius: 0.5rem;\n  --font-body: system-ui, sans-serif;\n}"],
                    ["p", "Starter-kit keeps its colours, corners, fonts and spacing in the first section of one stylesheet. A new client theme starts by changing those lines."]
                ]
            },
            {
                title: "Fluid type with clamp()",
                excerpt: "How to make headings scale smoothly between phone and desktop widths without a dozen media queries.",
                authors: ["layla"],
                lead: "clamp() takes a minimum, a preferred value and a maximum. Set the middle value in viewport units and headings resize themselves.",
                points: [
                    "Use clamp() on headings and large display text, not on body copy.",
                    "Keep the minimum readable on the smallest phone you support.",
                    "Test with browser zoom as well as narrow widths.",
                    "Set a sensible line-height for each size; big text needs tighter leading."
                ],
                takeaway: "One well-chosen clamp() replaces a stack of breakpoint overrides.",
                blocks: [
                    ["code", "css", "h1 {\n  font-size: clamp(2rem, 1.4rem + 3vw, 3.5rem);\n  line-height: 1.1;\n}"]
                ]
            },
            {
                title: "Dark mode with CSS variables",
                excerpt: "One set of component styles, two palettes: how to switch themes with custom properties and respect the system preference.",
                authors: ["omar"],
                lead: "Dark mode is easy when colour lives in variables. You change the variables and every component follows.",
                points: [
                    "Define colour tokens once and override them under a data attribute and a media query.",
                    "Set color-scheme so form controls and scrollbars follow the theme.",
                    "Check images and borders in both modes; pure white borders look harsh on dark.",
                    "Store an explicit choice, otherwise follow prefers-color-scheme."
                ],
                takeaway: "Never hard-code a hex colour in a component; put it in a token and theme the token.",
                blocks: [
                    ["code", "css", "html[data-theme=\"dark\"] {\n  --color-bg: #121216;\n  --color-text: #f2f2f5;\n  color-scheme: dark;\n}"]
                ]
            },
            {
                title: "Modern CSS: has(), container queries and nesting",
                excerpt: "Three additions to CSS that replace JavaScript and media queries for many everyday layout jobs.",
                authors: ["owner"],
                featured: true,
                lead: "CSS has grown up. Three features in particular remove a lot of the code we used to write around layout.",
                points: [
                    "Nesting groups related selectors with & without a preprocessor.",
                    "Container queries adapt a component to its own width, not the viewport.",
                    "The :has() selector styles a parent based on its children, which is great for forms and cards.",
                    "Feature-detect with @supports before relying on any of them for critical layout."
                ],
                takeaway: "Use them to simplify; keep the fallback readable so old browsers still get a usable page.",
                blocks: [
                    ["code", "css", ".post-card:has(img) {\n  grid-template-rows: auto 1fr auto;\n}\n\n.card {\n  container-type: inline-size;\n}\n\n@container (min-width: 30rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}"]
                ]
            },
            {
                title: "Spacing and rhythm without a framework",
                excerpt: "How to pick a spacing scale, apply it consistently and avoid the margin-collapse surprises that come with ad hoc values.",
                authors: ["layla"],
                lead: "Spacing is the difference between a page that feels calm and one that feels accidental. A small scale fixes most of it.",
                points: [
                    "Choose a scale with a repeated step, such as 0.25, 0.5, 1, 1.5, 2, 3 and 4 rem.",
                    "Apply vertical rhythm to the content wrapper so every block is spaced the same way.",
                    "Prefer gap in flex and grid layouts over margins on children.",
                    "Do not add spacing to the last child; let the container own the gap."
                ],
                takeaway: "When spacing looks wrong, the fix is usually to remove one margin and add a gap.",
                blocks: [
                    ["code", "css", ".gh-content > * + * {\n  margin-block-start: 1.5em;\n}"]
                ]
            },
            {
                title: "Layout with CSS grid and flexbox together",
                excerpt: "When to reach for grid (two dimensions) and when flexbox is simpler, using the theme's card and header layouts as examples.",
                authors: ["layla"],
                lead: "Grid and flexbox are complements. Grid handles the page and the card grid; flexbox handles rows of things that size themselves.",
                points: [
                    "Use grid for page structure and for the loop of post cards.",
                    "Use flexbox for a header bar, a row of buttons or a byline.",
                    "Use auto-fit with a minmax minimum so the grid adapts without breakpoints.",
                    "Remember that gap works in both."
                ],
                takeaway: "If you are setting widths on flex children to align columns, a grid is probably what you want.",
                blocks: [
                    ["code", "css", ".loop-grid {\n  display: grid;\n  gap: 1.5rem;\n  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));\n}"]
                ]
            },
            {
                title: "Designing for long-form reading",
                excerpt: "Line length, line height, contrast and the measure: the four levers that decide whether a long article is comfortable.",
                authors: ["noor"],
                lead: "Long articles are the core of a publication. Making them comfortable to read is mostly about restraint.",
                points: [
                    "Cap the text column at around 65 to 75 characters.",
                    "Give body text a line height near 1.6 and headings a tighter one.",
                    "Keep links underlined or clearly distinguished; colour alone fails in dark mode.",
                    "Use generous spacing between blocks so the page is easy to skim."
                ],
                takeaway: "Read your own longest post on a phone. If you start skimming, the typography needs work.",
                blocks: [
                    ["p", "Every demo post on this site uses the same content wrapper, so the measure and rhythm are identical from a short note to a long guide."]
                ]
            },
            {
                title: "Card design: consistency through tokens",
                excerpt: "How a small set of tokens keeps post cards, feature cards and call to actions in the same visual family.",
                authors: ["omar"],
                lead: "Cards are the building block of a Ghost list page. A few shared tokens keep them from drifting apart as you add variants.",
                points: [
                    "Share radius, border, shadow and padding tokens across all cards.",
                    "Let content decide the height; do not fix card heights.",
                    "Make the whole card clickable, but keep the title as the real link.",
                    "Check how the card looks without an image or a tag."
                ],
                takeaway: "One card component with optional parts beats five card components.",
                blocks: [
                    ["p", "The post-card partial is shared by the home page, tag pages, author pages and the index. It handles missing images and tags gracefully."]
                ]
            },
            {
                title: "Icon rules for a consistent set",
                excerpt: "How starter-kit's icons are stored as partials, drawn on a common grid and coloured with currentColor.",
                authors: ["omar"],
                visibility: "members",
                lead: "Icons are easy to accumulate into a mess. A few rules keep them looking like a family and easy to swap.",
                points: [
                    "Draw every icon on the same 24 by 24 grid with a consistent stroke width.",
                    "Store each icon as a partial and include it by name.",
                    "Use currentColor so icons match the text or button colour.",
                    "Mark decorative icons aria-hidden and give standalone icon buttons a label."
                ],
                takeaway: "A consistent grid matters more than a perfect individual icon.",
                blocks: [
                    ["p", `The starter kit ships its icons under <code>partials/icons</code> and uses them on buttons such as search and dark mode.`]
                ]
            },
            {
                title: "Component boundaries: what belongs in a partial",
                excerpt: "How to decide when markup should become a partial, and how to keep partials from turning into a hidden framework.",
                authors: ["samira"],
                lead: "Partials are how Handlebars code stays readable. But a partial per div is just a different kind of mess.",
                points: [
                    "Make a partial when the same markup appears more than twice, or when a template becomes hard to scan.",
                    "Pass data through the context where you can; document the values a partial expects at the top.",
                    "Keep partials presentational; avoid nesting five levels deep.",
                    "Delete a partial the moment it has one caller and no chance of a second."
                ],
                takeaway: "A partial should have a name you can say out loud and a job you can explain in one sentence.",
                blocks: [
                    ["p", "The theme's partials are mostly the pieces you would name on a whiteboard: header, footer, post card, navigation, sharing, prev-next."]
                ]
            }
        ]
    },
    {
        key: "publishing",
        tag: "publishing",
        pointsTitle: "Key points",
        posts: [
            {
                title: "Writing for the web: an honest checklist",
                excerpt: "The habits that make an article easy to scan, trust and finish: clear titles, short paragraphs and no burying the point.",
                authors: ["samira"],
                lead: "People do not read on the web so much as scan and then decide. Writing for that behaviour is a craft, not a trick.",
                points: [
                    "Put the main point in the first paragraph.",
                    "Use descriptive subheadings so a reader can find the section they need.",
                    "Keep paragraphs to three or four sentences.",
                    "Name the actor in a sentence; prefer \"we shipped it\" to \"it was shipped\"."
                ],
                takeaway: "Draft quickly, then edit once for structure and once for cuts.",
                blocks: [
                    ["ul", ["Does the title promise something the post delivers?", "Can a reader skim the subheadings and get the argument?", "Is every link a destination worth the click?"]]
                ]
            },
            {
                title: "Newsletters from the same post",
                excerpt: "How Ghost can deliver a post by email, and how to write a post that works on a page and in an inbox.",
                authors: ["owner"],
                lead: "In Ghost, a post can also be an email. That is a huge shortcut: write once, publish to the site and the inbox together.",
                points: [
                    "A post is sent to a newsletter only when you choose to send it.",
                    "Keep the most important content early so the email makes sense without scrolling.",
                    "Newsletter design settings live in Admin, separate from the theme.",
                    "Not every post should be an email; send when the post has something worth an inbox."
                ],
                takeaway: "Newsletters work best when they feel like a letter, not an export of the blog.",
                blocks: [
                    ["p", "This demo site does not send emails, but the newsletter and signup forms are real. Subscribing here would only sign you up for this demo."]
                ]
            },
            {
                title: "An editorial workflow for a small team",
                excerpt: "A lightweight process for drafts, reviews and scheduled publishing when two or three people write.",
                authors: ["layla"],
                lead: "A small team does not need a heavy workflow. It needs clear states and one place to look.",
                points: [
                    "Use drafts for work in progress and a review column in Admin for anything ready.",
                    "Contributors submit drafts; an Editor checks and publishes.",
                    "Schedule posts a day or two ahead so the RSS and newsletter are predictable.",
                    "Keep an internal tag for \"needs fact check\" so nothing slips."
                ],
                takeaway: "Write the workflow down in one paragraph and stick to it for a month; adjust after that.",
                blocks: [
                    ["p", "Ghost supports scheduled posts natively, and internal tags are hidden from public visitors."]
                ]
            },
            {
                title: "SEO fields that actually matter",
                excerpt: "Titles, descriptions, slugs and canonical URLs: which settings change how a post appears in search and when to leave them alone.",
                authors: ["owner"],
                lead: "Most SEO advice is either obvious or out of date. A few fields genuinely change what a search result looks like.",
                points: [
                    "Keep the title meaningful and specific; it is the clickable headline.",
                    "Write a meta description that reads like a sentence, not a keyword list.",
                    "Keep slugs short and stable; changing one later breaks links.",
                    "Set a canonical URL only when the content was published elsewhere first."
                ],
                takeaway: "The best SEO is a site people want to link to. Fields are polish, not strategy.",
                blocks: [
                    ["p", "Ghost generates a sitemap and RSS feed automatically, and both come from the same published content."]
                ]
            },
            {
                title: "Content strategy for a side project",
                excerpt: "How to choose what to write about, how often, and how to stop a side project from becoming a chore.",
                authors: ["owner"],
                lead: "A side project only lives if writing stays sustainable. That usually means writing less than you think, about fewer things.",
                points: [
                    "Write about what you are building; the work supplies the topics.",
                    "Pick a cadence you can keep in a bad week, not a good one.",
                    "Keep a running list of questions people ask you; each is a post.",
                    "Batch: draft two or three short posts in one sitting."
                ],
                takeaway: "Publishing consistently beats publishing brilliantly and then disappearing for four months.",
                blocks: [
                    ["quote", "Ship small, often, and in public."]
                ]
            },
            {
                title: "Tags, series and collections without a plugin",
                excerpt: "How to use tags and internal tags to group posts, build series and keep the public tag pages tidy.",
                authors: ["layla"],
                lead: "Ghost's tags are simple, but with internal tags and a little naming discipline they cover series and collections too.",
                points: [
                    "Public tags create archive pages and appear in lists.",
                    "Internal tags start with a hash and are hidden from visitors; use them for workflow.",
                    "Give each tag a description, since tag pages display it.",
                    "Prefer a dozen broad tags to fifty narrow ones."
                ],
                takeaway: "Tags are navigation. Every tag is a promise to make a page worth visiting.",
                blocks: [
                    ["p", "This demo has ten public tags, one per cluster, and each tag page has a short description."]
                ]
            },
            {
                title: "Writing a good excerpt",
                excerpt: "What the excerpt is used for, where custom excerpts win over auto excerpts, and how to write one that earns the click.",
                authors: ["noor"],
                lead: "The excerpt is the sentence under a post title on every card, feed and newsletter. It is the most-read sentence of any post.",
                points: [
                    "If you do not set a custom excerpt, Ghost generates one from the opening text.",
                    "Write a custom excerpt when the opening does not summarise the post.",
                    "Keep it to a single sentence or two.",
                    "Write it after the post is finished, when you know what it says."
                ],
                takeaway: "The excerpt sells the post; the first paragraph delivers on it.",
                blocks: [
                    ["p", "Every post in this demo has a custom excerpt; you can see them in the cards across the home page."]
                ]
            },
            {
                title: "Handling comments without losing your weekend",
                excerpt: "How native Ghost comments work, who can post, and some moderation habits that keep threads civil.",
                authors: ["samira"],
                visibility: "members",
                lead: "Ghost's native comments are a good fit for a small publication: no third-party embed, members only, and moderation tools built in.",
                points: [
                    "Comments can be set to all members, paid members or nobody.",
                    "Moderate early and often; set the tone in the first few threads.",
                    "Hide replies instead of deleting when a thread needs cleaning.",
                    "Turn comments off on posts that only invite spam, such as link roundups if you attract them."
                ],
                takeaway: "A quiet comment section is not a failure. A hostile one is.",
                blocks: [
                    ["p", "Comments on this demo are enabled for members. Leave one on a public post to see the native helper in action."]
                ]
            },
            {
                title: "Owning your audience",
                excerpt: "Why email subscribers matter more than followers, and how a self-hosted publication keeps the relationship.",
                authors: ["samira"],
                lead: "Followers on a platform are rented. A mailing list on your own Ghost site is yours, exportable and independent of an algorithm.",
                points: [
                    "Collect emails on your own domain and keep the list exportable.",
                    "Ask for the subscription once, clearly, and never pre-check a box.",
                    "Write to people like people, not like a segment.",
                    "Respect unsubscribes immediately; the list should be smaller and engaged."
                ],
                takeaway: "A thousand readers who chose you are worth a hundred thousand who scrolled past.",
                blocks: [
                    ["quote", "Own the list, own the audience."]
                ]
            },
            {
                title: "Voice, tone and editing your own work",
                excerpt: "Some practical notes on finding a voice and editing your own writing without sanding off what makes it yours.",
                authors: ["samira"],
                lead: "Voice is what remains when you stop trying to sound like everyone else. Editing is how you make that voice readable.",
                points: [
                    "Read your draft aloud; the spots you stumble are the spots to fix.",
                    "Cut adjectives and adverbs first; they are usually doing nothing.",
                    "Vary sentence length; a short one lands.",
                    "Leave the draft for a night before the final pass."
                ],
                takeaway: "If a sentence is only there to sound clever, delete it.",
                blocks: [
                    ["p", "These demo posts are all written in the same quiet voice so you can read the theme's typography under consistent conditions."]
                ]
            }
        ]
    },
    {
        key: "membership",
        tag: "membership",
        pointsTitle: "Key points",
        posts: [
            {
                title: "Why independent publishing needs readers, not ads",
                excerpt: "The economics of a reader-funded publication and why it is a better fit for a small, specific site than advertising.",
                authors: ["owner"],
                featured: true,
                lead: "Advertising rewards reach and punishes specificity. A reader-funded model rewards a site that is useful to a small group of the right people.",
                points: [
                    "Ads put a third party between you and the reader, and pay little for small audiences.",
                    "Memberships align incentives: a useful site is worth paying for.",
                    "A specific audience is an asset; an anonymous crowd is a lottery.",
                    "Start small: even a handful of paying members proves the model."
                ],
                takeaway: "You do not need a million readers. You need a hundred who find you genuinely useful.",
                blocks: [
                    ["p", "Ghost's membership features are built for exactly this: free members for reach and paid tiers for depth."]
                ]
            },
            {
                title: "Pricing a membership",
                excerpt: "How to think about price, tiers and what to include so that the offer is clear and fair to both sides.",
                authors: ["owner"],
                lead: "Pricing is a message, not just a number. A clear price and a clear promise are easier to sell than a clever discount.",
                points: [
                    "One tier is usually enough to start; add more when you know what to put in each.",
                    "Price against the value of the outcome, not against your time.",
                    "Make the free tier genuinely useful; it is how people decide to trust you.",
                    "Offer a clear annual option; committed readers like paying once."
                ],
                takeaway: "If you cannot say what a member gets in one sentence, the tier is not ready.",
                blocks: [
                    ["callout", "💡", "On this demo site paid posts are readable content from the generator; sign in with any test member to see the paywall disappear.", "blue"]
                ]
            },
            {
                title: "What to put behind the paywall",
                essential: true,
                excerpt: "A practical guide to choosing between public, members and paid posts, with examples of what works for a small publication.",
                authors: ["layla"],
                lead: "Gating is a balance. Gate too little and membership feels pointless; gate too much and nobody finds you.",
                points: [
                    "Keep your best introduction public; it is the shop window.",
                    "Put depth behind membership: guides, reviews, templates, the archive.",
                    "Use paid for the most specific, time-intensive work.",
                    "Use the paywall card to give the payoff and the reason to subscribe in one post."
                ],
                takeaway: "The free reader should leave with something useful, and the member should feel the difference.",
                blocks: [
                    ["p", `Compare a public post like <a href="/writing-for-the-web-an-honest-checklist/">Writing for the web</a> with a members post in the same cluster.`]
                ]
            },
            {
                title: "Growth without spam",
                excerpt: "How to find readers without annoying anyone, using the channels you already own and the content you already make.",
                authors: ["samira"],
                lead: "Growth does not have to mean tricks. The most durable channel is useful content shared by people who found it useful.",
                points: [
                    "Answer real questions in public; the post is the answer.",
                    "Cross-link between related posts so readers stay longer.",
                    "Share new posts once on the platforms you use, then let the archive work.",
                    "Never buy a list or trick a permission prompt."
                ],
                takeaway: "Slow growth is still growth if the people stay.",
                blocks: [
                    ["ul", ["One strong post a week beats five weak ones", "Link related posts in the footer", "Make the newsletter signup easy to find"]]
                ]
            },
            {
                title: "Case study: a one-person publication",
                excerpt: "A walk-through of how a single author can run a Ghost site, a members area and a newsletter without a team.",
                authors: ["owner"],
                featured: true,
                lead: "A one-person publication works by keeping the technical surface small. One platform, one theme, one mailing list.",
                points: [
                    "Ghost handles members, payments and email so you do not need to stitch tools together.",
                    "A small theme with a handful of custom settings needs no developer on call.",
                    "Write and schedule in batches; let the site do the delivery.",
                    "Spend the saved time on writing, not on plugins."
                ],
                takeaway: "The tools should disappear behind the work. If you spend more time maintaining the site than writing, simplify the site.",
                blocks: [
                    ["p", "This demo site is that case study: one Ghost instance, one theme, 100 posts, five authors and members enabled."]
                ]
            },
            {
                title: "Making good use of tiers",
                excerpt: "When a second tier makes sense, how to name it and how to avoid making free members feel like second class readers.",
                authors: ["layla"],
                lead: "Tiers let you offer more than one level of support. They work best when the difference is obvious and the names say something.",
                points: [
                    "Name tiers by what they support, not by an invented rank.",
                    "Put something concrete in the higher tier: more posts, templates, a call.",
                    "Do not retroactively paywall a post that was public.",
                    "Let people upgrade easily from their account screen."
                ],
                takeaway: "Each extra tier is another choice to make. Add one when you can describe it in a sentence.",
                blocks: [
                    ["p", "The portal's account and plans screens handle upgrades in two clicks, with no custom code in the theme."]
                ]
            },
            {
                title: "Writing a welcome email that isn't a wall of text",
                excerpt: "What a new member should see first, and how to keep the welcome message short and useful.",
                authors: ["noor"],
                lead: "The first email after a signup is a handshake. Length is the enemy of a good handshake.",
                points: [
                    "Say who you are and what you write about in one short paragraph.",
                    "Link one or two of your best public posts.",
                    "Explain how to change their plan or unsubscribe.",
                    "Keep it plain text without a second logo."
                ],
                takeaway: "One useful link is worth ten paragraphs of introduction.",
                blocks: [
                    ["p", "Ghost allows a welcome email per tier; the content is plain and sent automatically when someone subscribes."]
                ]
            },
            {
                title: "What to do when nobody subscribes",
                essential: true,
                excerpt: "A diagnostic checklist for a quiet signup form: is the offer clear, is the form visible, and is the writing findable?",
                authors: ["samira"],
                visibility: "members",
                lead: "A quiet list usually has a simple cause. Run through these before changing anything else.",
                points: [
                    "Is there a reason to subscribe stated in one sentence?",
                    "Is the form visible without scrolling the whole page?",
                    "Does the confirmation email arrive? Check spam and the email provider.",
                    "Is anyone finding the site at all? Traffic answers more than form tweaks."
                ],
                takeaway: "Fix the offer and the visibility before the colour of the button.",
                blocks: [
                    ["ul", ["Clear promise on the form", "Visible on the home page", "Confirmation email arrives", "Traffic exists"]]
                ]
            },
            {
                title: "Membership metrics worth watching",
                excerpt: "The handful of numbers that tell you whether a membership offer is working, and the ones not worth tracking.",
                authors: ["owner"],
                lead: "You do not need a dashboard. Four numbers tell you whether the membership is healthy.",
                points: [
                    "New free signups per month.",
                    "Free to paid conversion rate.",
                    "Churn: how many paid members leave.",
                    "Engagement: how many active members open the newsletter."
                ],
                takeaway: "Watch conversion and churn together; either one alone is half a story.",
                blocks: [
                    ["p", "Ghost's member analytics give you these numbers without external tools."]
                ]
            },
            {
                title: "The ethics of asking to be paid",
                essential: true,
                excerpt: "Some thoughts on asking readers for money honestly, and keeping the free read useful and respectful.",
                authors: ["layla"],
                visibility: "paid",
                lead: "Asking readers to pay is not rude, as long as the ask is honest and the free reading is still worth their time.",
                points: [
                    "Say plainly what the money supports.",
                    "Never punish free readers with a nagging popup or a forced delay.",
                    "Do not claim a paywall where there is none, or hide the unsubscribe link.",
                    "Show the value before the ask, not after."
                ],
                takeaway: "An honest ask is a service, not a sales pitch.",
                blocks: [
                    ["quote", "Ask once, clearly, and let the work do the arguing."]
                ]
            }
        ]
    },
    {
        key: "field-notes",
        tag: "field-notes",
        pointsTitle: "Notes",
        posts: [
            {
                title: "Field note: a week of writing at the kitchen table",
                essential: true,
                image: false,
                excerpt: "A short note on what a week of small daily writing sessions produced and what got in the way.",
                authors: ["samira"],
                lead: "A short note from a week of early morning writing, before the day job started.",
                points: [
                    "Five twenty-minute sessions produced four drafts and one usable post.",
                    "The main enemy was tidying the outline instead of writing.",
                    "A timer helped more than any tool."
                ],
                takeaway: "Twenty minutes a day is enough to make progress if it happens most days.",
                blocks: [
                    ["p", "Short notes like this are what the Field Notes tag is for: less structure, more observation."]
                ]
            },
            {
                title: "Field note: the first deploy of the demo site",
                excerpt: "What happened when the starter-kit demo went live, including the three things that went wrong.",
                authors: ["owner"],
                lead: "A short note about the first deploy of this demo site: what was easy, what broke and what was fixed.",
                points: [
                    "Uploading the theme zip was the easiest part.",
                    "The offline page was missing until someone created a page at /offline/.",
                    "Two internal links pointed at pages that did not exist yet; the demo content now creates them."
                ],
                takeaway: "Write down what went wrong on a deploy; the second one is much faster when you do.",
                blocks: [
                    ["callout", "📝", "Deploy notes are a gift to your future self.", "blue"]
                ]
            },
            {
                title: "Field note: the day the cache lied to me",
                excerpt: "A service worker bug that served a stale page for a day, what caused it and how it was fixed.",
                authors: ["layla"],
                lead: "A short post-mortem of a cache that was too clever for its own good.",
                points: [
                    "The worker cached an HTML response it should have skipped.",
                    "The fix was to check response headers before storing anything and to bump the cache version.",
                    "Testing with a fresh profile would have shown it immediately."
                ],
                takeaway: "If a worker caches HTML, you need a plan for every response it might see.",
                blocks: [
                    ["p", `The lesson is now baked into <a href="/a-safe-service-worker-for-ghost/">A safe service worker for Ghost</a>.`]
                ]
            },
            {
                title: "Field note: reading the gscan report slowly",
                excerpt: "What a handful of gscan warnings turned out to mean once we actually read them.",
                authors: ["noor"],
                lead: "A short note on a session spent reading gscan output line by line rather than fixing the top item.",
                points: [
                    "Several warnings were one missing partial referenced in three templates.",
                    "Two were deprecated helper patterns that had a simple replacement.",
                    "The strictest options surface things worth fixing before users do."
                ],
                takeaway: "Read every warning once; most of them are one real problem wearing different hats.",
                blocks: [
                    ["p", "gscan reports are grouped by severity so you can fix errors first, then work through the warnings."]
                ]
            },
            {
                title: "Field note: five authors, one style guide",
                excerpt: "How the demo's five fictional authors share a voice, and why consistency matters in demo content.",
                authors: ["omar"],
                lead: "A short note on why the demo posts all read like they were written by one careful person.",
                points: [
                    "Demo content exists to show the theme, so consistent length and voice make layouts comparable.",
                    "Author pages still have their own images, bios and post lists.",
                    "In a real publication, a short style guide saves a lot of editing."
                ],
                takeaway: "Consistency in demo content is a feature; no one wants four different rants in one theme demo.",
                blocks: [
                    ["p", "Each author in this demo has a short bio and a distinct set of posts, so bylines and author pages look real."]
                ]
            },
            {
                title: "Field note: measuring what a redesign did",
                excerpt: "A small before-and-after on a theme change, using only the browser's own tools.",
                authors: ["omar"],
                lead: "A short note on a theme change measured with DevTools rather than a dashboard.",
                points: [
                    "The largest win was the hero image size, not the CSS.",
                    "Removing one script moved the interaction metric more than any style change.",
                    "Scores varied between runs, so only differences larger than the noise were trusted."
                ],
                takeaway: "One change at a time, measured the same way twice.",
                blocks: [
                    ["p", "Keep a short note with the before and after numbers, including the connection profile used."]
                ]
            },
            {
                title: "Field note: where the demo images come from",
                excerpt: "A note on using deterministic placeholder images in demo content and why real uploads will differ.",
                authors: ["noor"],
                lead: "A short note about the pictures on this site: they are deterministic placeholders, not uploaded files.",
                points: [
                    "Every image URL is a seeded placeholder, so the same seed always returns the same picture.",
                    "Ghost leaves external image URLs alone, so img_url and srcset still work.",
                    "Real uploads live in content/images and get resized by Ghost itself."
                ],
                takeaway: "Placeholders keep a demo importable without shipping a media folder.",
                blocks: [
                    ["p", "The seed in each URL is derived from the post slug, which is why the same picture appears wherever the same post is shown."]
                ]
            },
            {
                title: "Field note: a weekend spent in CSS grid",
                excerpt: "A notebook entry from reworking the post card grid with auto-fit and minmax, and what broke.",
                authors: ["owner"],
                lead: "A short note on a weekend rework of the card grid, written while it was still fresh.",
                points: [
                    "auto-fit with a minmax minimum removed two media queries.",
                    "min(16rem, 100%) kept the cards from overflowing on very narrow screens.",
                    "Long titles wrapped badly until line-height was tightened for the card title."
                ],
                takeaway: "When a grid layout works at 320px and at 1600px, it will work almost everywhere.",
                blocks: [
                    ["code", "css", "grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));"]
                ]
            },
            {
                title: "Field note: the unglamorous work of fixing links",
                excerpt: "A short note on auditing internal links in a theme and why the broken ones matter more than people think.",
                authors: ["layla"],
                visibility: "members",
                lead: "A short note on a morning spent checking every internal link in the theme.",
                points: [
                    "Three privacy and terms links pointed at pages that did not exist.",
                    "Two different paths pointed at the same policy.",
                    "A link audit is cheap and makes a template feel finished."
                ],
                takeaway: "A broken link tells a reader the site is neglected. Fix them before you polish anything else.",
                blocks: [
                    ["p", "The demo content creates the policy and about pages that the theme templates link to, so every internal link resolves."]
                ]
            },
            {
                title: "Field note: what the archive looks like after a hundred posts, and why demo content deserves more effort than most people give it",
                essential: true,
                excerpt: "What a hundred posts look like in a tag list, an author page and pagination, and why demo content is worth the effort.",
                authors: ["samira"],
                lead: "A short note written after scrolling to the end of the hundredth demo post.",
                points: [
                    "Pagination and the tag list are only meaningful with enough posts to fill them.",
                    "Author pages look empty with one post each.",
                    "Mixed visibility is the only way to test the paywall path."
                ],
                takeaway: "A theme demo is only convincing when it has enough content to break the layout a little.",
                blocks: [
                    ["p", "Try the <a href='/tags/'>tag list</a> or the <a href='/'>home page</a> to see how it all hangs together."]
                ]
            }
        ]
    }
];
