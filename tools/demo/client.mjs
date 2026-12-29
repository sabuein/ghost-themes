/*
  tools/demo/client.mjs: sample posts for a client's theme, built from the topics
  in its demo.json. The text says that it is a sample, so nobody publishes it by
  mistake. Real posts can go in demo.json under "articles"; they come first.
*/

const PATTERNS = {
    en: {
        titles: [
            (t) => `${t}: where to start`,
            (t) => `${t}: five questions people ask`,
            (t) => `${t}: what we learned this year`,
            (t) => `${t}: a short guide`,
            (t) => `${t}: behind the scenes`,
            (t) => `${t}: three common mistakes`,
            (t) => `${t}: a checklist to keep`,
            (t) => `${t}: what is new this month`,
            (t) => `${t}: a story from a customer`,
            (t) => `${t}: how we choose`
        ],
        long: (t) => `${t}: a sample post with a very long title, so you can check how the cards, the post page and the menu behave when an editor writes far more than expected`,
        excerpt: (t) => `A sample post about ${t.toLowerCase()}. The excerpt tells readers in one sentence what they will find.`,
        lead: (t, site) => `This is a sample post for ${site}, under the topic “${t}”. It is here to show the design with a realistic amount of text. Replace it with your own.`,
        points: [
            "Open with the one thing you most want readers to remember.",
            "Add an example, a price or a date. Real details build trust.",
            "Finish with a clear next step, such as a visit, a call or a booking."
        ],
        more: [
            ["h2", "A heading for the main part"],
            ["p", "Two or three short paragraphs are enough for most posts. Keep each one to a single idea, and leave out anything readers already know."],
            ["quote", "A short quote from you or a customer works well here."],
            ["p", "Close by answering the question readers are most likely to ask next."]
        ],
        takeaway: "One sentence that sums up the post.",
        tag: (t) => `Sample posts about ${t.toLowerCase()}.`,
        authors: ["Sam Taylor", "Alex Morgan"],
        bio: "A sample author. Add a photo and one or two sentences about yourself.",
        description: "A sample site description. Say in one sentence what readers will find here.",
        topics: ["News", "Guides", "Stories"]
    },
    ar: {
        titles: [
            (t) => `${t}: من أين تبدأ`,
            (t) => `${t}: خمسة أسئلة شائعة`,
            (t) => `${t}: ما تعلمناه هذا العام`,
            (t) => `${t}: دليل قصير`,
            (t) => `${t}: خلف الكواليس`,
            (t) => `${t}: ثلاثة أخطاء شائعة`,
            (t) => `${t}: قائمة تحتفظ بها`,
            (t) => `${t}: جديد هذا الشهر`,
            (t) => `${t}: قصة من أحد عملائنا`,
            (t) => `${t}: كيف نختار`
        ],
        long: (t) => `${t}: مقال تجريبي بعنوان طويل جدًا، لترى كيف تتصرف البطاقات وصفحة المقال والقائمة عندما يكتب المحرر أكثر بكثير مما توقعه المصمم`,
        excerpt: (t) => `مقال تجريبي ضمن موضوع «${t}». يخبر المقتطف القارئ في جملة واحدة بما سيجده.`,
        lead: (t, site) => `هذا مقال تجريبي لموقع ${site} ضمن موضوع «${t}». وُضع لعرض التصميم مع قدر واقعي من النص. استبدل به مقالك.`,
        points: [
            "ابدأ بأهم شيء تريد أن يتذكره القارئ.",
            "أضف مثالًا أو سعرًا أو تاريخًا، فالتفاصيل الحقيقية تبني الثقة.",
            "اختم بخطوة واضحة، مثل زيارة أو اتصال أو حجز."
        ],
        more: [
            ["h2", "عنوان للجزء الرئيسي"],
            ["p", "تكفي فقرتان أو ثلاث لمعظم المقالات. اجعل لكل فقرة فكرة واحدة، واحذف ما يعرفه القارئ من قبل."],
            ["quote", "يناسب هذا المكان اقتباسًا قصيرًا منك أو من أحد عملائك."],
            ["p", "اختم بالإجابة عن أول سؤال سيخطر ببال القارئ."]
        ],
        takeaway: "جملة واحدة تلخص المقال.",
        tag: (t) => `مقالات تجريبية ضمن موضوع «${t}».`,
        authors: ["سامي ناصر", "رنا يوسف"],
        bio: "كاتب تجريبي. أضف صورة وجملة أو جملتين عنك.",
        description: "وصف تجريبي للموقع. اكتب في جملة واحدة ما سيجده القارئ هنا.",
        topics: ["أخبار", "أدلة", "قصص"]
    }
};

/** Turns demo.json into the same shape as the built-in posts, tags and authors. */
export function clientContent(brief, lang, slugify) {
    const text = PATTERNS[lang];
    const named = (list, prefix) => list.map((item, i) => {
        const entry = typeof item === "string" ? { name: item } : item;
        if (!entry.name) throw new Error(`demo.json: an entry in "${prefix}s" has no name`);
        return { ...entry, slug: entry.slug || slugify(entry.name) || `${prefix}-${i + 1}` };
    });
    const topics = named(brief.topics?.length ? brief.topics : text.topics, "topic");
    const people = named(brief.authors?.length ? brief.authors : text.authors, "author");

    const authors = Object.fromEntries(people.map((p) => [p.slug, { bio: text.bio, ...p }]));
    const tags = Object.fromEntries(topics.map((t) => [t.slug, [t.name, t.description || text.tag(t.name)]]));
    const keys = Object.keys(authors);
    const articles = brief.articles ?? [];

    for (const article of articles) {
        if (!article.title || !article.lead) throw new Error('demo.json: each entry in "articles" needs a "title" and a "lead"');
        if (article.topic && !topics.some((t) => t.name === article.topic)) throw new Error(`demo.json: no topic called "${article.topic}"`);
    }

    const posts = topics.map((topic, t) => ({
        key: topic.slug,
        tag: topic.slug,
        posts: [
            ...articles
                .filter((a) => (a.topic ?? topics[0].name) === topic.name)
                .map((a) => ({ ...a, essential: true, authors: [keys[0]] })),
            ...text.titles.map((title, i) => ({
                title: t === 1 % topics.length && i === 1 ? text.long(topic.name) : title(topic.name),
                slug: slugify(title(topic.name)) && lang === "en" ? undefined : `${topic.slug}-${i + 1}`,
                excerpt: text.excerpt(topic.name),
                authors: [keys[(t + i) % keys.length]],
                featured: i === 0 && t < 2,
                // One of each case a design has to handle, wherever the set is cut.
                essential: (t === 1 % topics.length && i === 1) || (t === 0 && i > 1 && i < 5),
                visibility: t === 0 && i === 2 ? "members" : t === 0 && i === 3 ? "paid" : undefined,
                image: t === 0 && i === 4 ? false : undefined,
                lead: text.lead(topic.name, brief.site),
                points: text.points,
                takeaway: text.takeaway,
                blocks: text.more
            }))
        ]
    }));
    return { posts, tags, authors, description: brief.description || text.description };
}
