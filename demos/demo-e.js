/* WebNex package demos — group E: Prime, Compare, Premium, Signature, Signature Pro. */
window.webnexDemos = window.webnexDemos || {};

(function (demos) {
  "use strict";

  demos.prime = {
    brand: "PRIME",
    mark: "P",
    nav: ["Idea", "Work", "Contact"],
    body: `
<main id="top">
  <section class="pm-hero">
    <div class="pm-type">
      <p class="demo-kicker">Prime &middot; 10 pages</p>
      <h1>One<br>idea,<br><em>made big.</em></h1>
      <a class="demo-btn" href="#strip">See the idea</a>
    </div>
    <div class="pm-art" role="img" aria-label="Abstract custom home image"></div>
  </section>

  <div class="pm-caption"><span>Custom home</span><span>Built around one strong idea</span><span>01 / 03</span></div>

  <section id="strip" class="pm-strip">
    <div><span class="p-num">01 / The idea</span><p>A single image and a line, held together by a grid that is not quite regular.</p></div>
    <div><span class="p-num">02 / The site</span><p>Ten pages behind the home, all in the same voice.</p></div>
    <div><span class="p-num">03 / The handover</span><p>Files, fonts and a short guide at the end.</p></div>
  </section>
</main>
`,
    css: `
body {
  --bg: #e8ddcd;
  --fg: #171411;
  --muted: #6b6258;
  --line: rgba(23, 20, 17, 0.18);
  --card: #f5ede1;
  --accent: #9e3f24;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1280px; padding-bottom: 34px; }
.pm-hero { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 30px; align-items: end; padding: 48px 0 30px; }
.pm-type h1 { margin: 8px 0 24px; font-size: clamp(56px, 10vw, 132px); line-height: 0.82; letter-spacing: -0.07em; }
.pm-type h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.pm-art { position: relative; aspect-ratio: 4 / 5; background: linear-gradient(145deg, #2e3a33, #87957c 55%, #d9b996); }
.pm-art::after { content: "ONE / 01"; position: absolute; right: 14px; bottom: 12px; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em; color: #fff; }
.pm-caption { display: flex; justify-content: space-between; gap: 20px; margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--line); font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.pm-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; padding: 26px 0 0; }
.pm-strip div { padding-top: 10px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.pm-strip p { margin: 6px 0 0; }
@media (max-width: 760px) { .pm-hero { grid-template-columns: 1fr; } .pm-art { aspect-ratio: 4 / 3; } .pm-strip { grid-template-columns: 1fr; } }
`
  };

  demos.compare = {
    brand: "A/B",
    mark: "A",
    nav: ["Table", "Notes"],
    body: `
<main id="top">
  <section class="cp-head">
    <div>
      <p class="demo-kicker">Compare &middot; 11 pages</p>
      <h1>Put them<br><em>side by side.</em></h1>
    </div>
    <p>One table does the work of three paragraphs. On a phone it scrolls sideways.</p>
  </section>

  <section class="cp-table" aria-label="Demo comparison table">
    <table>
      <thead>
        <tr><th> </th><th>Small</th><th>Middle</th><th>Large</th></tr>
      </thead>
      <tbody>
        <tr><th>Pages</th><td>3</td><td>6</td><td>12</td></tr>
        <tr><th>Pictures</th><td>15</td><td>32</td><td>56</td></tr>
        <tr><th>Map</th><td class="yes">Yes</td><td class="yes">Yes</td><td class="yes">Yes</td></tr>
        <tr><th>Motion</th><td>No</td><td>Optional</td><td class="yes">Yes</td></tr>
        <tr><th>Updates</th><td>1</td><td>2</td><td>3</td></tr>
        <tr><th>Price</th><td>&euro;149</td><td>&euro;249</td><td>&euro;399</td></tr>
      </tbody>
    </table>
  </section>

  <p class="cp-note"><span>Scroll the table on a phone</span><span>Made-up figures</span></p>
</main>
`,
    css: `
body {
  --bg: #eef3f4;
  --fg: #101820;
  --muted: #65727a;
  --line: rgba(16, 24, 32, 0.16);
  --card: #fbfdfd;
  --accent: #0b5f9e;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.cp-head { display: flex; justify-content: space-between; align-items: end; gap: 30px; padding: 64px 0 28px; border-bottom: 1px solid var(--line); }
.cp-head h1 { margin: 8px 0 0; font-size: clamp(46px, 7vw, 92px); line-height: 0.9; letter-spacing: -0.06em; }
.cp-head h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.cp-head p { max-width: 26ch; margin: 0; font-size: 13px; color: var(--muted); }
.cp-table { overflow-x: auto; padding: 22px 0 10px; }
.cp-table table { width: 100%; min-width: 680px; border-collapse: collapse; font-size: 13px; }
.cp-table th, .cp-table td { padding: 13px 14px; border-bottom: 1px solid var(--line); text-align: left; }
.cp-table thead th { border-bottom: 2px solid var(--fg); font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.cp-table tbody th { font-weight: 500; }
.cp-table td.yes { color: var(--accent); font-weight: 700; }
.cp-note { display: flex; justify-content: space-between; gap: 20px; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
@media (max-width: 700px) { .cp-head { display: block; } .cp-head p { margin-top: 16px; } }
`
  };

  demos.premium = {
    brand: "MERIDIAN",
    mark: "M",
    nav: ["Story", "Work", "Contact"],
    body: `
<main id="top">
  <section class="px-hero">
    <div>
      <p class="demo-kicker">Premium &middot; 12 pages</p>
      <h1>A longer<br><em>story.</em></h1>
      <p class="demo-lede">Room for several ideas, a longer text and a full site behind the home. This is the version with no rush.</p>
    </div>
    <div class="px-film" role="img" aria-label="Abstract premium image"></div>
  </section>

  <section class="px-rows">
    <article class="px-row">
      <div class="px-img px-img-a"></div>
      <div><span class="p-num">01 / The beginning</span><h2>Start with one room.</h2><p>A short text and one image, then the next room. The page unfolds at a walking pace.</p></div>
    </article>
    <article class="px-row">
      <div class="px-img px-img-b"></div>
      <div><span class="p-num">02 / The work</span><h2>Show the process.</h2><p>Three steps, six images, no stock phrases. The work can speak for itself.</p></div>
    </article>
    <article class="px-row">
      <div class="px-img px-img-c"></div>
      <div><span class="p-num">03 / The detail</span><h2>Finish with a note.</h2><p>A large quote, the contact details and one last picture. Then stop.</p></div>
    </article>
  </section>

  <blockquote class="px-quote">&ldquo;A large site can still feel quiet.&rdquo;</blockquote>
</main>
`,
    css: `
body {
  --bg: #f1ebe2;
  --fg: #241417;
  --muted: #77645f;
  --line: rgba(36, 20, 23, 0.16);
  --card: #fbf6ed;
  --accent: #7d1e2c;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1220px; }
.px-hero { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: clamp(24px, 5vw, 64px); align-items: end; padding: 64px 0 36px; border-bottom: 1px solid var(--line); }
.px-hero h1 { margin: 8px 0 18px; font-family: var(--font-head); font-weight: 400; font-size: clamp(52px, 9vw, 118px); line-height: 0.86; letter-spacing: -0.05em; }
.px-hero h1 em { color: var(--accent); }
.px-hero .demo-lede { max-width: 34ch; font-size: 16px; }
.px-film { aspect-ratio: 4 / 5; background: linear-gradient(145deg, #3c2522, #8a5c4b 60%, #d9c1a6); }
.px-rows { padding: 28px 0; }
.px-row { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 34px; align-items: center; padding: 24px 0; border-bottom: 1px solid var(--line); }
.px-row:nth-child(even) { grid-template-columns: 1.1fr 0.9fr; }
.px-row:nth-child(even) .px-img { order: 2; }
.px-img { min-height: 230px; }
.px-img-a { background: linear-gradient(135deg, #c8b9a6, #7e6754 60%, #33251d); }
.px-img-b { background: linear-gradient(135deg, #c2cbc6, #75857d 60%, #2b3733); }
.px-img-c { background: linear-gradient(135deg, #d4c1b1, #966b58 60%, #3c261f); }
.px-row h2 { margin: 0 0 10px; font-family: var(--font-head); font-weight: 400; font-size: clamp(26px, 3.4vw, 42px); line-height: 1; }
.px-row p { margin: 0; font-size: 13px; color: var(--muted); }
.px-quote { margin: 8px 0 0; padding: 34px 0; border-top: 3px solid var(--accent); font-family: var(--font-head); font-size: clamp(26px, 4vw, 44px); line-height: 1.1; }
@media (max-width: 760px) { .px-hero { grid-template-columns: 1fr; } .px-row, .px-row:nth-child(even) { grid-template-columns: 1fr; } .px-row:nth-child(even) .px-img { order: 0; } }
`
  };

  demos.signature = {
    brand: "SIGNATURE",
    mark: "S",
    nav: ["Index", "Studio", "Contact"],
    body: `
<main id="top">
  <section class="sg-hero">
    <div class="sg-meta">Signature<br>Bespoke / 14 pages<br>One project</div>
    <h1>Made<br><em>for one.</em></h1>
  </section>

  <div class="sg-note"><span>Layout, type and sections</span><span>01 / 03</span></div>

  <section class="sg-grid">
    <article class="sg-cell"><span>01</span><h2>Type with a point of view.</h2></article>
    <article class="sg-cell"><span>02</span><h2>A grid that can break.</h2></article>
    <article class="sg-cell"><span>03</span><h2>One colour, used once.</h2></article>
    <article class="sg-cell"><span>04</span><h2>Words with room.</h2></article>
    <article class="sg-cell"><span>05</span><h2>Images at full size.</h2></article>
    <article class="sg-cell"><span>06</span><h2>A handover you can keep.</h2></article>
  </section>
</main>
`,
    css: `
body {
  --bg: #101010;
  --fg: #f0eee8;
  --muted: #9a9790;
  --line: rgba(240, 238, 232, 0.16);
  --card: #161616;
  --accent: #d8c9a8;
  --accent-ink: #101010;
  --radius: 0px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.sg-hero { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 30px; padding: 64px 0 30px; border-bottom: 1px solid var(--line); }
.sg-meta { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; line-height: 1.9; text-transform: uppercase; color: var(--muted); }
.sg-hero h1 { margin: 0; font-family: var(--font-head); font-weight: 400; font-size: clamp(60px, 11vw, 150px); line-height: 0.8; letter-spacing: -0.06em; }
.sg-hero h1 em { color: var(--accent); }
.sg-note { display: flex; justify-content: space-between; gap: 20px; padding: 18px 0; border-bottom: 1px solid var(--line); font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.sg-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin-top: 24px; border: 1px solid var(--line); background: var(--line); }
.sg-cell { min-height: 150px; padding: 18px; background: var(--bg); }
.sg-cell span { font-family: var(--font-mono); font-size: 9px; color: var(--accent); }
.sg-cell h2 { margin: 10px 0 0; font-family: var(--font-head); font-weight: 400; font-size: 22px; line-height: 1.1; }
@media (max-width: 760px) { .sg-hero { grid-template-columns: 1fr; } .sg-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 440px) { .sg-grid { grid-template-columns: 1fr; } }
`
  };

  demos.signaturepro = {
    brand: "SIGNATURE PRO",
    mark: "SP",
    nav: ["Index", "Detail", "Contact"],
    body: `
<main id="top">
  <section class="sx-hero">
    <p class="demo-kicker">Signature Pro &middot; 16 pages</p>
    <h1>The full<br><em>set.</em></h1>
    <p class="demo-lede">Every common page, more detail and a longer handover. The index is the home page.</p>
  </section>

  <section class="sx-index" aria-label="Page index">
    <a class="sx-row" href="#top"><span>01</span><strong>Home</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>02</span><strong>Services</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>03</span><strong>About</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>04</span><strong>Work</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>05</span><strong>FAQ</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>06</span><strong>Contact</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>07</span><strong>Notes</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>08</span><strong>Archive</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>09</span><strong>Details</strong><span class="arrow">&nearr;</span></a>
    <a class="sx-row" href="#top"><span>10</span><strong>Files</strong><span class="arrow">&nearr;</span></a>
  </section>

  <div class="sx-foot"><span>16 pages in the full set</span><span>Bespoke plus</span><span>Demo</span></div>
</main>
`,
    css: `
body {
  --bg: #0e1114;
  --fg: #f2f3f0;
  --muted: #9a9f9d;
  --line: rgba(242, 243, 240, 0.16);
  --card: #14181c;
  --accent: #c7d6cf;
  --accent-ink: #0e1114;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1280px; }
.sx-hero { padding: 60px 0 30px; border-bottom: 1px solid var(--line); }
.sx-hero h1 { margin: 8px 0 20px; font-size: clamp(56px, 10vw, 140px); line-height: 0.84; letter-spacing: -0.07em; }
.sx-hero h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.sx-hero .demo-lede { max-width: 44ch; font-size: 15px; }
.sx-index { display: grid; grid-template-columns: 1fr 1fr; gap: 0 40px; border-top: 1px solid var(--line); }
.sx-row { display: grid; grid-template-columns: 28px 1fr auto; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid var(--line); font-family: var(--font-mono); font-size: 11px; color: var(--muted); text-decoration: none; }
.sx-row strong { font-family: var(--font-head); font-size: 15px; font-weight: 500; letter-spacing: -0.01em; color: var(--fg); }
.sx-row .arrow { color: var(--accent); }
.sx-foot { display: flex; justify-content: space-between; gap: 20px; padding: 18px 0; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
@media (max-width: 700px) { .sx-index { grid-template-columns: 1fr; } }
`
  };
})(window.webnexDemos);
