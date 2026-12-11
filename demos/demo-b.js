/* WebNex package demos — group B: Cards, Journal, Map, Catalogue, Event. */
window.webnexDemos = window.webnexDemos || {};

(function (demos) {
  "use strict";

  demos.cards = {
    brand: "DECK",
    mark: "D",
    nav: ["Sections", "Contact"],
    body: `
<main id="top">
  <section class="cd-hero">
    <div>
      <p class="demo-kicker">Cards &middot; 3 pages</p>
      <h1>Each idea,<br><em>one card.</em></h1>
    </div>
    <p>Short sections in a card grid. Fast to scan, easy to grow, and still calm on a phone.</p>
  </section>

  <section class="cd-grid">
    <article class="cd-card"><span class="num">01</span><h2>Start with one line.</h2><p>A card can hold one idea and no more. That is the point.</p><span class="arrow">Read more &rarr;</span></article>
    <article class="cd-card"><span class="num">02</span><h2>Short blocks.</h2><p>Each card is a small section: a title, a line and a link.</p><span class="arrow">Read more &rarr;</span></article>
    <article class="cd-card"><span class="num">03</span><h2>Room to grow.</h2><p>Add a new card without touching the layout.</p><span class="arrow">Read more &rarr;</span></article>
    <article class="cd-card"><span class="num">04</span><h2>One accent.</h2><p>A single colour keeps the grid calm.</p><span class="arrow">Read more &rarr;</span></article>
    <article class="cd-card"><span class="num">05</span><h2>Made for phones.</h2><p>The cards stack in two columns, then one.</p><span class="arrow">Read more &rarr;</span></article>
    <article class="cd-card"><span class="num">06</span><h2>Ready to send.</h2><p>Three pages, five links, one clear contact route.</p><span class="arrow">Read more &rarr;</span></article>
  </section>
</main>
`,
    css: `
body {
  --bg: #e8efe9;
  --fg: #16211c;
  --muted: #607066;
  --line: rgba(22, 33, 28, 0.2);
  --card: #f7faf6;
  --accent: #2a5b44;
  --accent-ink: #ffffff;
  --radius: 22px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1180px; }
.cd-hero { display: flex; justify-content: space-between; align-items: end; gap: 30px; padding: 70px 0 30px; border-bottom: 1px solid var(--line); }
.cd-hero h1 { margin: 8px 0 0; font-size: clamp(44px, 7vw, 92px); line-height: 0.9; letter-spacing: -0.06em; }
.cd-hero p { max-width: 30ch; margin: 0; font-size: 14px; color: var(--muted); }
.cd-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 20px 0 10px; }
.cd-card { display: flex; flex-direction: column; gap: 10px; min-height: 200px; padding: 22px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--card); transition: transform 0.2s ease, border-color 0.2s ease; }
.cd-card:hover { transform: translateY(-3px); border-color: var(--accent); }
.cd-card:nth-child(1), .cd-card:nth-child(6) { grid-column: span 2; }
.cd-card .num { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; color: var(--muted); }
.cd-card h2 { margin: 0; font-size: clamp(22px, 2.4vw, 30px); line-height: 1; }
.cd-card p { margin: 0; font-size: 13px; color: var(--muted); }
.cd-card .arrow { margin-top: auto; font-family: var(--font-mono); font-size: 11px; color: var(--accent); }
@media (max-width: 760px) {
  .cd-hero { display: block; }
  .cd-grid { grid-template-columns: 1fr 1fr; }
  .cd-card:nth-child(n) { grid-column: span 1; min-height: 0; }
  .cd-card:nth-child(1) { grid-column: span 2; }
}
@media (max-width: 440px) { .cd-grid { grid-template-columns: 1fr; } .cd-card:nth-child(n) { grid-column: span 1; } }
`
  };

  demos.journal = {
    brand: "THE QUIET LEDGER",
    mark: "Q",
    nav: ["Latest", "About"],
    body: `
<main id="top">
  <section class="jr-head">
    <div>
      <p class="demo-kicker">Journal &middot; 4 pages</p>
      <h1>Notes,<br><em>dated.</em></h1>
    </div>
    <p>An article list and a clean reading page. New entries go at the top.</p>
  </section>

  <section class="jr-grid">
    <article class="jr-feature">
      <span class="tag">Field note &middot; 04.12</span>
      <h2>The case for fewer pages.</h2>
      <p>A site does not need more pages. It needs the right ones. This layout gives each note a date, a title and enough room to read without a sidebar in the way.</p>
      <a class="demo-btn" href="#top">Read the note</a>
    </article>
    <ul class="jr-list">
      <li><a href="#top"><time>28.11.26</time><h3>A short site is a feature</h3><span>&rarr;</span></a></li>
      <li><a href="#top"><time>19.11.26</time><h3>The quiet home page</h3><span>&rarr;</span></a></li>
      <li><a href="#top"><time>07.11.26</time><h3>One picture, one line</h3><span>&rarr;</span></a></li>
      <li><a href="#top"><time>24.10.26</time><h3>Write the contact page first</h3><span>&rarr;</span></a></li>
      <li><a href="#top"><time>02.10.26</time><h3>What a date can do</h3><span>&rarr;</span></a></li>
    </ul>
  </section>
</main>
`,
    css: `
body {
  --bg: #f4f0e7;
  --fg: #191713;
  --muted: #706b61;
  --line: rgba(25, 23, 19, 0.18);
  --card: #fbf8f1;
  --accent: #2452c9;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1140px; }
.jr-head { display: flex; justify-content: space-between; align-items: end; gap: 24px; padding: 70px 0 30px; border-bottom: 2px solid var(--fg); }
.jr-head h1 { margin: 8px 0 0; font-family: var(--font-head); font-weight: 400; font-size: clamp(46px, 8vw, 100px); line-height: 0.88; letter-spacing: -0.05em; }
.jr-head h1 em { color: var(--accent); }
.jr-head p { max-width: 28ch; margin: 0; font-size: 13px; color: var(--muted); }
.jr-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: clamp(28px, 5vw, 64px); padding: 28px 0 12px; }
.jr-feature { padding-bottom: 24px; border-bottom: 1px solid var(--line); }
.jr-feature .tag { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); }
.jr-feature h2 { margin: 10px 0 14px; font-family: var(--font-head); font-weight: 400; font-size: clamp(30px, 4vw, 52px); line-height: 1; }
.jr-feature p { font-size: 15px; line-height: 1.7; color: var(--muted); }
.jr-list { list-style: none; margin: 0; padding: 0; }
.jr-list a { display: grid; grid-template-columns: 70px 1fr 20px; gap: 14px; align-items: start; padding: 14px 0; border-bottom: 1px solid var(--line); text-decoration: none; }
.jr-list time { padding-top: 3px; font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
.jr-list h3 { margin: 0; font-family: var(--font-head); font-weight: 400; font-size: 19px; line-height: 1.2; }
.jr-list .arrow { color: var(--muted); }
@media (max-width: 760px) { .jr-grid { grid-template-columns: 1fr; } .jr-head { display: block; } .jr-head p { margin-top: 16px; } }
`
  };

  demos.map = {
    brand: "PIN 52",
    mark: "P",
    nav: ["Place", "Visit"],
    body: `
<main id="top">
  <section class="mp-cover">
    <div class="mp-map" role="img" aria-label="Stylised map with a pin">
      <span class="mp-pin"><span>52</span></span>
    </div>
    <div class="mp-card">
      <p class="demo-kicker">Map &middot; 4 pages</p>
      <h1>Find us<br>before you read.</h1>
      <p class="demo-lede">Address, opening hours and the map sit above the fold. The text comes after.</p>
      <a class="demo-btn" href="#top">Get directions</a>
    </div>
  </section>

  <section class="mp-details">
    <div><span class="p-num">Address</span><p>52 Lindenhof<br>10117 Berlin</p></div>
    <div><span class="p-num">Open</span><p>Tue&ndash;Sat<br>10:00&ndash;18:00</p></div>
    <div><span class="p-num">Contact</span><p>hello@pin52.example<br>+49 30 555 0102</p></div>
  </section>
</main>
`,
    css: `
body {
  --bg: #eef1ed;
  --fg: #17221b;
  --muted: #647169;
  --line: rgba(23, 34, 27, 0.18);
  --card: #fbfcf8;
  --accent: #e2642f;
  --accent-ink: #ffffff;
  --radius: 2px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1280px; }
.mp-cover { display: grid; grid-template-columns: 1.25fr 0.75fr; min-height: 58vh; margin-top: 30px; border: 1px solid var(--line); }
.mp-map { position: relative; min-height: 380px; overflow: hidden; background: repeating-linear-gradient(35deg, transparent 0 38px, rgba(23, 34, 27, 0.08) 38px 40px), linear-gradient(90deg, transparent 49.7%, rgba(23, 34, 27, 0.14) 49.7% 50.3%, transparent 50.3%), linear-gradient(0deg, transparent 39.7%, rgba(23, 34, 27, 0.12) 39.7% 40.3%, transparent 40.3%), #dfe6d8; }
.mp-map::before { content: ""; position: absolute; inset: 18% 12%; border: 1px solid rgba(23, 34, 27, 0.12); border-radius: 46% 54% 60% 40%; }
.mp-pin { position: absolute; left: 52%; top: 42%; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50% 50% 50% 0; background: var(--accent); box-shadow: 0 12px 26px -12px rgba(0, 0, 0, 0.5); transform: rotate(-45deg); }
.mp-pin span { color: #fff; font-family: var(--font-mono); font-size: 13px; font-weight: 700; transform: rotate(45deg); }
.mp-card { display: flex; flex-direction: column; justify-content: center; padding: clamp(24px, 4vw, 44px); background: var(--card); }
.mp-card h1 { margin: 8px 0 14px; font-size: clamp(36px, 5vw, 64px); line-height: 0.92; letter-spacing: -0.05em; }
.mp-card .demo-lede { margin-bottom: 18px; font-size: 14px; }
.mp-details { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 26px 0; }
.mp-details div { padding-top: 10px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.mp-details p { margin: 6px 0 0; }
@media (max-width: 760px) { .mp-cover { grid-template-columns: 1fr; } .mp-map { min-height: 300px; } .mp-details { grid-template-columns: 1fr; } }
`
  };

  demos.catalogue = {
    brand: "INDEX SUPPLY",
    mark: "I",
    nav: ["Categories", "All items", "Contact"],
    body: `
<main id="top">
  <section class="ct-head">
    <div>
      <p class="demo-kicker">Catalogue &middot; 30 pictures</p>
      <h1>A place<br><em>for everything.</em></h1>
    </div>
    <p>Four categories, a grid of items, and a five-page structure that can grow.</p>
  </section>

  <section class="ct-cats" aria-label="Categories">
    <a class="ct-cat" href="#items"><span>01</span><strong>Objects</strong></a>
    <a class="ct-cat" href="#items"><span>02</span><strong>Paper</strong></a>
    <a class="ct-cat" href="#items"><span>03</span><strong>Tools</strong></a>
    <a class="ct-cat" href="#items"><span>04</span><strong>Archive</strong></a>
  </section>

  <section id="items" class="ct-items">
    <article class="ct-item"><div class="thumb thumb-a"></div><h2>No. 01 &middot; Vessel</h2><p>Stoneware &middot; &euro;48</p></article>
    <article class="ct-item"><div class="thumb thumb-b"></div><h2>No. 02 &middot; Fold</h2><p>Paper &middot; &euro;12</p></article>
    <article class="ct-item"><div class="thumb thumb-c"></div><h2>No. 03 &middot; Handle</h2><p>Steel &middot; &euro;36</p></article>
    <article class="ct-item"><div class="thumb thumb-d"></div><h2>No. 04 &middot; Grid</h2><p>Print &middot; &euro;24</p></article>
    <article class="ct-item"><div class="thumb thumb-e"></div><h2>No. 05 &middot; Block</h2><p>Wood &middot; &euro;29</p></article>
    <article class="ct-item"><div class="thumb thumb-f"></div><h2>No. 06 &middot; Line</h2><p>Glass &middot; &euro;18</p></article>
  </section>
</main>
`,
    css: `
body {
  --bg: #f5f1e8;
  --fg: #17140f;
  --muted: #726b5d;
  --line: rgba(23, 20, 15, 0.16);
  --card: #fffdf8;
  --accent: #b56a1e;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.ct-head { display: flex; justify-content: space-between; align-items: end; gap: 30px; padding: 64px 0 26px; border-bottom: 1px solid var(--line); }
.ct-head h1 { margin: 8px 0 0; font-size: clamp(44px, 7vw, 90px); line-height: 0.9; letter-spacing: -0.06em; }
.ct-head h1 em { font-family: Georgia, serif; font-weight: 400; }
.ct-head p { max-width: 30ch; margin: 0; font-size: 13px; color: var(--muted); }
.ct-cats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; margin: 20px 0 28px; border: 1px solid var(--line); background: var(--line); }
.ct-cat { display: flex; flex-direction: column; justify-content: space-between; min-height: 110px; padding: 18px; background: var(--bg); color: var(--fg); text-decoration: none; }
.ct-cat span { font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em; color: var(--muted); }
.ct-cat strong { font-size: clamp(18px, 2vw, 24px); }
.ct-cat:hover { background: var(--card); }
.ct-items { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding-bottom: 20px; }
.ct-item .thumb { aspect-ratio: 4 / 3; border: 1px solid var(--line); }
.ct-item h2 { margin: 10px 0 2px; font-size: 15px; }
.ct-item p { margin: 0; font-family: var(--font-mono); font-size: 11px; color: var(--muted); }
.thumb-a { background: linear-gradient(135deg, #d9cbb8, #8d7257 60%, #3d2f23); }
.thumb-b { background: linear-gradient(135deg, #ece5d9, #b8a58a 60%, #6d5c48); }
.thumb-c { background: linear-gradient(135deg, #ced4d3, #7b8a8a 60%, #344241); }
.thumb-d { background: linear-gradient(135deg, #e4ded6, #a59a8b 60%, #574d40); }
.thumb-e { background: linear-gradient(135deg, #d7c6ad, #9a7447 60%, #49301d); }
.thumb-f { background: linear-gradient(135deg, #d8e1df, #7c9995 60%, #2e4744); }
@media (max-width: 760px) { .ct-head { display: block; } .ct-cats { grid-template-columns: 1fr 1fr; } .ct-items { grid-template-columns: 1fr 1fr; } }
@media (max-width: 440px) { .ct-items { grid-template-columns: 1fr; } }
`
  };

  demos.event = {
    brand: "DAYLIGHT",
    mark: "D",
    nav: ["Programme", "Visit"],
    body: `
<main id="top">
  <section class="ev-hero">
    <div>
      <p class="demo-kicker">Event &middot; 5 pages</p>
      <h1>One day.<br><em>Three rooms.</em></h1>
    </div>
    <p>Dates, times and rooms in one clear board. The schedule is the home page.</p>
  </section>

  <section class="ev-board">
    <div class="ev-row"><span class="time">09:30</span><h2>Doors and coffee</h2><p>Pick up a badge and find a seat.</p><span class="room">Room A</span></div>
    <div class="ev-row"><span class="time">10:15</span><h2>A quieter web</h2><p>Why fewer pages can do more.</p><span class="room">Room A</span></div>
    <div class="ev-row"><span class="time">11:30</span><h2>Type in public</h2><p>One typeface, three sizes.</p><span class="room">Room B</span></div>
    <div class="ev-row"><span class="time">13:00</span><h2>Lunch</h2><p>Long tables, short queues.</p><span class="room">Room C</span></div>
    <div class="ev-row"><span class="time">14:30</span><h2>Make it move</h2><p>Motion with a reason.</p><span class="room">Room B</span></div>
    <div class="ev-row"><span class="time">16:00</span><h2>Closing note</h2><p>Questions and one last coffee.</p><span class="room">Room A</span></div>
  </section>
</main>
`,
    css: `
body {
  --bg: #10100e;
  --fg: #f2eee4;
  --muted: #a19a8c;
  --line: rgba(242, 238, 228, 0.18);
  --card: #171713;
  --accent: #f0c33b;
  --accent-ink: #10100e;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.ev-hero { display: flex; justify-content: space-between; align-items: end; gap: 24px; padding: 64px 0 30px; border-bottom: 1px solid var(--line); }
.ev-hero h1 { margin: 8px 0 0; font-size: clamp(46px, 8vw, 100px); line-height: 0.88; letter-spacing: -0.06em; }
.ev-hero h1 em { color: var(--accent); }
.ev-hero p { max-width: 28ch; margin: 0; font-size: 13px; color: var(--muted); }
.ev-board { margin-top: 24px; border-top: 1px solid var(--line); }
.ev-row { display: grid; grid-template-columns: 80px 1fr 1fr 120px; gap: 16px; align-items: baseline; padding: 16px 0; border-bottom: 1px solid var(--line); }
.ev-row .time { font-family: var(--font-mono); font-size: 11px; color: var(--accent); }
.ev-row h2 { margin: 0; font-size: 18px; }
.ev-row p { margin: 0; font-size: 12px; color: var(--muted); }
.ev-row .room { text-align: right; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.08em; color: var(--muted); }
@media (max-width: 700px) { .ev-hero { display: block; } .ev-hero p { margin-top: 16px; } .ev-row { grid-template-columns: 64px 1fr; } .ev-row p { grid-column: 2; } .ev-row .room { display: none; } }
`
  };
})(window.webnexDemos);
