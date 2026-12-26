/*
  tools/demo-content-clusters-2.mjs: demo posts, clusters 6-10.

  Content data for tools/demo-content.mjs. Same post shape as clusters 1:
  title, excerpt, authors, tags, featured, visibility, image, caption,
  lead, points, takeaway, blocks.
*/

export const clusters2 = [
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
                excerpt: "Tokens, components and utility classes without a framework: how starter-kit structures its stylesheet.",
                authors: ["layla"],
                lead: "A design system does not require a library. CSS custom properties, one file per component and a short naming convention go a long way.",
                points: [
                    "Define colours, spacing and radii as custom properties on the root element.",
                    "Split the CSS into small component files and import them from one entry point.",
                    "Name classes by what they look like or do, not by the page they appear on.",
                    "Keep specificity flat; one class per element is usually enough."
                ],
                takeaway: "A design system is a small set of decisions written down and reused, not a catalogue of components.",
                blocks: [
                    ["code", "css", ":root {\n  --color-text: #1b1b22;\n  --color-bg: #ffffff;\n  --space-s: 0.5rem;\n  --radius: 0.5rem;\n  --font-body: system-ui, sans-serif;\n}"],
                    ["p", "Starter-kit keeps its tokens in a reset and base file, then imports component files for cards, buttons and layout."]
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
                    "The offline page 404ed until it was created and its template was selected.",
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
                title: "Field note: what the archive looks like after a year",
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
                    ["p", "This is the last of the 100 demo posts. Try the <a href='/tags/'>tag list</a> or the <a href='/'>home page</a> to see how it all hangs together."]
                ]
            }
        ]
    }
];
