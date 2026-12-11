// WebNex — one data file for all 26 packages.
// OnePage is the gold extra. The 25 plans are different site types, not job names.
(function () {
  "use strict";

  var onepage = {
    key: "onepage",
    name: "OnePage",
    tag: "Personal",
    price: 7,
    pages: 1,
    links: 3,
    images: 10,
    maps: 0,
    priority: 0,
    animation: 0,
    updates: 0,
    meta: "1 page",
    note: "average price",
    gold: true,
    signature: "One personal page with your links",
    desc: "A personal one-page site: a profile picture, a short text and your links. For you or a few friends, not for a business.",
    includes: [
      "1 static page",
      "3 link buttons",
      "Up to 10 pictures",
      "No updates",
      "Small help to set the site up on GitHub"
    ]
  };

  var plans = [
    {
      key: "landing", name: "Landing", tag: "Launch", price: 74,
      pages: 1, links: 2, images: 5, maps: 0, priority: 0, animation: 0, updates: 0,
      meta: "1 page",
      signature: "Full-screen launch with one action",
      desc: "One screen, one message, one action. For a launch or a short wait list.",
      includes: ["1 page", "2 link buttons", "Up to 5 pictures", "One action", "Files handed over"]
    },
    {
      key: "essential", name: "Essential", tag: "Brochure", price: 89,
      pages: 2, links: 3, images: 8, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      signature: "Two-page brochure, no extra sections",
      desc: "A short two-page site: who you are and how to reach you.",
      includes: ["2 pages", "3 link buttons", "Up to 8 pictures", "Contact block", "1 update"]
    },
    {
      key: "gallery", name: "Gallery", tag: "Image", price: 104,
      pages: 2, links: 4, images: 20, maps: 0, priority: 0, animation: 0, updates: 1,
      meta: "2 pages",
      signature: "Photo-wall home with a lightbox",
      desc: "A photo-first site where the work fills the page.",
      includes: ["2 pages", "4 link buttons", "Up to 20 pictures", "Lightbox viewer", "1 update"]
    },
    {
      key: "starter", name: "Starter", tag: "Core", price: 112,
      pages: 3, links: 4, images: 15, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      signature: "Three clear pages and a map",
      desc: "A sharp three-page site: home, about and contact.",
      includes: ["3 pages", "4 link buttons", "Up to 15 pictures", "Google Maps", "1 update"]
    },
    {
      key: "split", name: "Split", tag: "Layout", price: 127,
      pages: 3, links: 5, images: 14, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      signature: "Split-screen home: image one side, text the other",
      desc: "A split home with a large image and a clear text column.",
      includes: ["3 pages", "5 link buttons", "Up to 14 pictures", "Split-screen home", "1 update"]
    },
    {
      key: "cards", name: "Cards", tag: "Layout", price: 134,
      pages: 3, links: 5, images: 18, maps: 1, priority: 0, animation: 0, updates: 1,
      meta: "3 pages",
      signature: "Sections built from short cards",
      desc: "A site made from card sections that scan fast on a phone.",
      includes: ["3 pages", "5 link buttons", "Up to 18 pictures", "Card sections", "1 update"]
    },
    {
      key: "journal", name: "Journal", tag: "Text", price: 142,
      pages: 4, links: 6, images: 12, maps: 0, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      signature: "Dated article list and clean article page",
      desc: "A site with an article list, dates and a clean reading page.",
      includes: ["4 pages", "6 link buttons", "Up to 12 pictures", "Article list", "2 updates"]
    },
    {
      key: "map", name: "Map", tag: "Place", price: 149,
      pages: 4, links: 6, images: 16, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "4 pages",
      signature: "Map and address above the fold",
      desc: "A location-first site that shows the map before the text.",
      includes: ["4 pages", "6 link buttons", "Up to 16 pictures", "Map-first home", "2 updates"]
    },
    {
      key: "catalogue", name: "Catalogue", tag: "Image", price: 164,
      pages: 5, links: 7, images: 30, maps: 0, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      signature: "Category grid with a page for each group",
      desc: "A category grid for a longer list of items, with a page for each group.",
      includes: ["5 pages", "7 link buttons", "Up to 30 pictures", "Category grid", "2 updates"]
    },
    {
      key: "event", name: "Event", tag: "Schedule", price: 172,
      pages: 5, links: 7, images: 14, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      signature: "Schedule blocks with dates and times",
      desc: "A schedule-led site with dates, times and one clear action.",
      includes: ["5 pages", "7 link buttons", "Up to 14 pictures", "Schedule blocks", "2 updates"]
    },
    {
      key: "directory", name: "Directory", tag: "List", price: 179,
      pages: 5, links: 8, images: 12, maps: 0, priority: 1, animation: 0, updates: 2,
      meta: "5 pages",
      signature: "Index list of names, text and links",
      desc: "A clean index of entries, each with a short text and a link.",
      includes: ["5 pages", "8 link buttons", "Up to 12 pictures", "Entry list", "2 updates"]
    },
    {
      key: "business", name: "Business", tag: "Full", price: 187,
      pages: 6, links: 8, images: 32, maps: 1, priority: 1, animation: 0, updates: 2,
      meta: "6 pages",
      signature: "Six pages, no missing common section",
      desc: "A complete site: home, services, about, work, FAQ and contact.",
      includes: ["6 pages", "8 link buttons", "Up to 32 pictures", "Priority delivery", "2 updates"]
    },
    {
      key: "video", name: "Video", tag: "Motion", price: 202,
      pages: 6, links: 9, images: 12, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "6 pages",
      signature: "Video wall with one film first",
      desc: "A video wall that puts one film first and keeps the text short.",
      includes: ["6 pages", "9 link buttons", "Up to 12 pictures", "Video wall", "3 updates"]
    },
    {
      key: "audio", name: "Audio", tag: "Sound", price: 209,
      pages: 7, links: 9, images: 8, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "7 pages",
      signature: "Episode list with short notes",
      desc: "An episode list with short notes and a link to each file.",
      includes: ["7 pages", "9 link buttons", "Up to 8 pictures", "Episode list", "3 updates"]
    },
    {
      key: "timeline", name: "Timeline", tag: "Story", price: 217,
      pages: 7, links: 10, images: 24, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "7 pages",
      signature: "Chronological layout from start to now",
      desc: "A chronological site that tells a story from start to now.",
      includes: ["7 pages", "10 link buttons", "Up to 24 pictures", "Timeline layout", "3 updates"]
    },
    {
      key: "multilingual", name: "Multilingual", tag: "Language", price: 224,
      pages: 8, links: 10, images: 24, maps: 1, priority: 1, animation: 0, updates: 3,
      meta: "8 pages",
      signature: "Two languages and a switch on every page",
      desc: "The same site in two languages, with a switch on every page.",
      includes: ["8 pages", "10 link buttons", "Up to 24 pictures", "Two languages", "3 updates"]
    },
    {
      key: "lookbook", name: "Lookbook", tag: "Image", price: 239,
      pages: 8, links: 11, images: 60, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "8 pages",
      signature: "Large spreads in a slow sequence",
      desc: "Large image spreads in a slow, magazine-style sequence.",
      includes: ["8 pages", "11 link buttons", "Up to 60 pictures", "Large image spreads", "3 updates"]
    },
    {
      key: "studio", name: "Studio", tag: "Image", price: 247,
      pages: 9, links: 11, images: 48, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "9 pages",
      signature: "Full-bleed gallery with quiet captions",
      desc: "A full-bleed gallery with quiet captions and a short about page.",
      includes: ["9 pages", "11 link buttons", "Up to 48 pictures", "Full-bleed gallery", "3 updates"]
    },
    {
      key: "motion", name: "Motion", tag: "Motion", price: 262,
      pages: 9, links: 12, images: 30, maps: 0, priority: 1, animation: 1, updates: 3,
      meta: "9 pages",
      signature: "Sections that reveal as you scroll",
      desc: "A site with scroll motion: sections move and reveal as you read.",
      includes: ["9 pages", "12 link buttons", "Up to 30 pictures", "Scroll motion", "3 updates"]
    },
    {
      key: "press", name: "Press", tag: "Kit", price: 269,
      pages: 10, links: 12, images: 20, maps: 0, priority: 1, animation: 0, updates: 3,
      meta: "10 pages",
      signature: "Media kit with logos, facts and files",
      desc: "A media kit with logos, facts, a short bio and download links.",
      includes: ["10 pages", "12 link buttons", "Up to 20 pictures", "Media kit page", "3 updates"]
    },
    {
      key: "prime", name: "Prime", tag: "Custom", price: 277,
      pages: 10, links: 13, images: 40, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "10 pages",
      signature: "One custom idea in the home",
      desc: "A custom home built around one strong idea, with a full site behind it.",
      includes: ["10 pages", "13 link buttons", "Up to 40 pictures", "Custom home", "3 updates"]
    },
    {
      key: "compare", name: "Compare", tag: "Text", price: 284,
      pages: 11, links: 13, images: 28, maps: 0, priority: 1, animation: 1, updates: 3,
      meta: "11 pages",
      signature: "Tables that put options side by side",
      desc: "Tables that put plans, sizes or features side by side.",
      includes: ["11 pages", "13 link buttons", "Up to 28 pictures", "Comparison tables", "3 updates"]
    },
    {
      key: "premium", name: "Premium", tag: "Custom", price: 299,
      pages: 12, links: 14, images: 56, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "12 pages",
      signature: "Several ideas in one large custom site",
      desc: "A large custom site with room for several ideas and a longer story.",
      includes: ["12 pages", "14 link buttons", "Up to 56 pictures", "Custom sections", "3 updates"]
    },
    {
      key: "signature", name: "Signature", tag: "Bespoke", price: 337,
      pages: 14, links: 16, images: 62, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "14 pages",
      signature: "Full bespoke layout and type",
      desc: "A bespoke site: layout, type and sections made for one project.",
      includes: ["14 pages", "16 link buttons", "Up to 62 pictures", "Bespoke layout", "3 updates"]
    },
    {
      key: "signaturepro", name: "Signature Pro", tag: "Bespoke", price: 374,
      pages: 16, links: 18, images: 68, maps: 1, priority: 1, animation: 1, updates: 3,
      meta: "16 pages",
      signature: "Bespoke plus extra pages and handover",
      desc: "The full bespoke set with extra pages, more detail and a longer handover.",
      includes: ["16 pages", "18 link buttons", "Up to 68 pictures", "Bespoke plus", "3 updates"]
    }
  ];

  var extras = {
    page: 19,
    link: 4,
    image: 1,
    map: 4,
    priority: 5,
    animation: 22,
    update: { 1: 4, 2: 6, 3: 9 },
    customBase: 22
  };

  function byKey(key) {
    if (key === "onepage") return onepage;
    for (var i = 0; i < plans.length; i += 1) {
      if (plans[i].key === key) return plans[i];
    }
    return null;
  }

  function formatPrice(value) {
    var rounded = Math.round(Number(value) * 100) / 100;
    return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2);
  }

  function money(value) {
    return "\u20AC" + formatPrice(value);
  }

  window.webnexPlans = {
    onepage: onepage,
    plans: plans,
    all: [onepage].concat(plans),
    extras: extras,
    byKey: byKey,
    formatPrice: formatPrice,
    money: money
  };
})();
