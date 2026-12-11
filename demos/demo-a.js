/* WebNex package demos — group A: Landing, Essential, Gallery, Starter, Split. */
window.webnexDemos = window.webnexDemos || {};

(function (demos) {
  "use strict";

  demos.landing = {
    brand: "NOVA",
    mark: "N",
    nav: ["Start", "The idea", "Join"],
    body: `
<main id="top" class="lp-main">
  <section class="lp-cover">
    <p class="demo-kicker">Launch 01 &middot; 2026</p>
    <h1>A quieter<br><em>way to launch.</em></h1>
    <p class="demo-lede">One screen. One idea. One place to join. That is the whole site.</p>
    <a class="demo-btn" href="#join">Join the list</a>
    <div class="lp-index"><span>01 / Launch</span><span>A new object</span><span>Out now</span></div>
  </section>

  <section id="join" class="lp-join">
    <div>
      <p class="demo-kicker">The one action</p>
      <h2>Leave your email.<br>We write once.</h2>
    </div>
    <div>
      <p class="demo-lede">No newsletter, no weekly mail. One message when the doors open.</p>
      <form class="lp-form">
        <input type="email" placeholder="you@example.com" aria-label="Email address">
        <button class="demo-btn" type="submit">Join the list</button>
      </form>
      <p class="demo-note">Demo form. Nothing is sent.</p>
    </div>
  </section>
</main>
`,
    css: `
body {
  --bg: #0a0d0b;
  --fg: #eff4ea;
  --muted: #9aa59b;
  --line: rgba(239, 244, 234, 0.18);
  --card: #111612;
  --accent: #d8ff3f;
  --accent-ink: #0a0d0b;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  background: radial-gradient(90% 60% at 85% 15%, rgba(216, 255, 63, 0.08), transparent 60%), var(--bg);
}

.demo-site { max-width: none; padding: 0 clamp(20px, 4vw, 56px) 40px; }
.demo-head { border-bottom: 0; padding: 22px 0; }
.lp-main { min-height: calc(100vh - 64px); display: flex; flex-direction: column; }
.lp-cover { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 9vh 0 7vh; }
.lp-cover h1 { margin: 10px 0 0; max-width: 10ch; font-size: clamp(52px, 10.5vw, 140px); font-weight: 800; line-height: 0.86; letter-spacing: -0.06em; }
.lp-cover h1 em { font-style: italic; color: var(--accent); }
.lp-cover .demo-lede { max-width: 36ch; margin: 28px 0 26px; font-size: clamp(16px, 1.6vw, 20px); }
.lp-cover .demo-btn { width: max-content; }
.lp-index { display: flex; justify-content: space-between; gap: 20px; margin-top: 9vh; padding-top: 14px; border-top: 1px solid var(--line); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.lp-join { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: clamp(28px, 6vw, 80px); align-items: start; padding: 64px 0 20px; border-top: 1px solid var(--line); }
.lp-join h2 { margin: 10px 0 0; font-size: clamp(30px, 4.6vw, 54px); line-height: 1; letter-spacing: -0.04em; }
.lp-form { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.lp-form input { flex: 1 1 220px; min-width: 0; padding: 12px 14px; border: 1px solid var(--line); background: transparent; color: var(--fg); border-radius: 0; font: inherit; }
.lp-form input:focus { outline: 1px solid var(--accent); }
.lp-join .demo-note { margin-top: 16px; }
@media (max-width: 720px) { .lp-join { grid-template-columns: 1fr; } .lp-index { margin-top: 48px; } }
`
  };

  demos.essential = {
    brand: "HARROW",
    mark: "H",
    nav: ["Intro", "Contact"],
    body: `
<main id="top">
  <section class="es-hero">
    <div>
      <p class="demo-kicker">Essential &middot; two pages</p>
      <h1>Small site.<br><em>Clear words.</em></h1>
    </div>
    <div class="es-side">
      <p class="demo-lede">Harrow makes quiet objects for the home. This page says who we are and how to reach us. That is all it needs to do.</p>
      <a class="demo-btn" href="#contact">Get in touch</a>
    </div>
  </section>

  <section id="contact" class="es-two">
    <div>
      <p class="demo-kicker">Page 01 &middot; Who we are</p>
      <h2>Useful things,<br>made slowly.</h2>
      <p>We work in small runs and keep the range short. No catalogue, no noise: a short introduction and a clear way to write to us.</p>
    </div>
    <div class="es-contact">
      <p class="demo-kicker">Page 02 &middot; Contact</p>
      <h2>Write to us.</h2>
      <p>hello@harrow.example<br>+49 30 555 0142<br>Mon&ndash;Fri, 9&ndash;17</p>
      <a href="mailto:hello@harrow.example">hello@harrow.example</a>
    </div>
  </section>
</main>
`,
    css: `
body {
  --bg: #f6f1e7;
  --fg: #1d2b24;
  --muted: #6e7566;
  --line: rgba(29, 43, 36, 0.18);
  --card: #fffdf8;
  --accent: #2f5d50;
  --accent-ink: #ffffff;
  --radius: 2px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1040px; padding-bottom: 40px; }
.es-hero { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: clamp(28px, 6vw, 72px); align-items: end; padding: clamp(54px, 8vw, 96px) 0 46px; border-bottom: 1px solid var(--line); }
.es-hero h1 { margin: 10px 0 0; font-family: var(--font-head); font-weight: 400; font-size: clamp(46px, 7vw, 88px); line-height: 0.94; letter-spacing: -0.04em; }
.es-hero h1 em { font-style: italic; color: var(--accent); }
.es-side { padding-bottom: 6px; }
.es-side .demo-lede { margin-bottom: 22px; font-size: 16px; }
.es-two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(26px, 6vw, 64px); padding: 56px 0 10px; }
.es-two h2 { margin: 10px 0 16px; font-family: var(--font-head); font-weight: 400; font-size: clamp(28px, 4vw, 44px); line-height: 1; }
.es-contact { padding-left: clamp(26px, 5vw, 54px); border-left: 1px solid var(--line); }
.es-contact a { display: inline-block; margin-top: 18px; color: var(--accent); font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.06em; text-decoration: none; border-bottom: 1px solid currentColor; }
@media (max-width: 760px) { .es-hero, .es-two { grid-template-columns: 1fr; } .es-contact { padding: 26px 0 0; border-left: 0; border-top: 1px solid var(--line); } }
`
  };

  demos.gallery = {
    brand: "FIELDWORK",
    mark: "F",
    nav: ["Wall", "Info"],
    body: `
<main id="top">
  <section class="gal-intro">
    <div>
      <p class="demo-kicker">Gallery &middot; 20 pictures</p>
      <h1>Selected<br><em>frames.</em></h1>
    </div>
    <p>A photo-wall home, a lightbox and a short information page. The pictures do the talking.</p>
  </section>

  <section class="gal-wall" aria-label="Demo gallery">
    <button type="button" class="gal-shot g1" data-lightbox data-label="Frame 01 &middot; Morning"><span>01 / Morning</span></button>
    <button type="button" class="gal-shot g2" data-lightbox data-label="Frame 02 &middot; Stone"><span>02 / Stone</span></button>
    <button type="button" class="gal-shot g3" data-lightbox data-label="Frame 03 &middot; Field"><span>03 / Field</span></button>
    <button type="button" class="gal-shot g4" data-lightbox data-label="Frame 04 &middot; Water"><span>04 / Water</span></button>
    <button type="button" class="gal-shot g5" data-lightbox data-label="Frame 05 &middot; Wall"><span>05 / Wall</span></button>
    <button type="button" class="gal-shot g6" data-lightbox data-label="Frame 06 &middot; Sky"><span>06 / Sky</span></button>
    <button type="button" class="gal-shot g7" data-lightbox data-label="Frame 07 &middot; Table"><span>07 / Table</span></button>
  </section>

  <div class="gal-more"><span>20 images in the full set</span><a class="p-link" href="#top">Request the full gallery</a></div>
</main>
`,
    css: `
body {
  --bg: #f4f2ed;
  --fg: #11100e;
  --muted: #6c6a63;
  --line: rgba(17, 16, 14, 0.16);
  --card: #ffffff;
  --accent: #e84c2a;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1280px; }
.gal-intro { display: flex; justify-content: space-between; align-items: end; gap: 30px; padding: 72px 0 34px; border-bottom: 1px solid var(--line); }
.gal-intro h1 { margin: 8px 0 0; font-size: clamp(46px, 8vw, 104px); line-height: 0.9; letter-spacing: -0.06em; }
.gal-intro h1 em { font-family: Georgia, serif; font-weight: 400; }
.gal-intro p { max-width: 34ch; margin: 0; font-size: 14px; color: var(--muted); }
.gal-wall { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; padding: 14px 0 28px; }
.gal-shot { position: relative; grid-column: span 4; aspect-ratio: 4 / 3; min-height: 150px; padding: 0; border: 0; overflow: hidden; cursor: pointer; background: #ddd; }
.gal-shot::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.36), transparent 55%); }
.gal-shot:nth-child(1) { grid-column: span 7; aspect-ratio: 16 / 10; }
.gal-shot:nth-child(2) { grid-column: span 5; aspect-ratio: 4 / 5; }
.gal-shot:nth-child(3) { grid-column: span 3; }
.gal-shot:nth-child(4) { grid-column: span 5; }
.gal-shot:nth-child(5) { grid-column: span 4; }
.gal-shot:nth-child(6) { grid-column: span 6; aspect-ratio: 16 / 8; }
.gal-shot:nth-child(7) { grid-column: span 6; aspect-ratio: 16 / 8; }
.gal-shot span { position: absolute; left: 10px; bottom: 8px; z-index: 2; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.08em; color: #fff; }
.gal-shot:hover::after { background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent 55%); }
.g1 { background: linear-gradient(145deg, #c9d6cc, #3f5d50 60%, #1b2a22); }
.g2 { background: linear-gradient(30deg, #e8d8c3, #8f7660 55%, #3a2a20); }
.g3 { background: linear-gradient(120deg, #d4d8c4, #7f8b5f 50%, #2c3525); }
.g4 { background: linear-gradient(200deg, #cadde2, #557d88 55%, #1c3038); }
.g5 { background: linear-gradient(90deg, #ded3c7, #9c7f6c 50%, #47362d); }
.g6 { background: linear-gradient(180deg, #b9c7d3, #6f8497 55%, #2a3744); }
.g7 { background: linear-gradient(135deg, #e4d9d1, #aa7d70 55%, #513229); }
.gal-more { display: flex; justify-content: space-between; gap: 20px; padding-top: 16px; border-top: 1px solid var(--line); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.gal-more a { color: var(--fg); text-decoration: none; }
@media (max-width: 700px) {
  .gal-intro { display: block; padding: 48px 0 24px; }
  .gal-intro p { margin-top: 18px; }
  .gal-shot:nth-child(n) { grid-column: span 6; aspect-ratio: 1 / 1; }
  .gal-shot:first-child { grid-column: span 12; aspect-ratio: 4 / 3; }
}
`
  };

  demos.starter = {
    brand: "NORTHLINE",
    mark: "N",
    nav: ["Home", "About", "Contact"],
    body: `
<main id="top">
  <section class="st-hero">
    <div>
      <p class="demo-kicker">Starter &middot; 3 pages</p>
      <h1>Home, about,<br><em>contact.</em></h1>
    </div>
    <p>Three clear pages with one map. The first step for a small brand that needs to be found and understood.</p>
  </section>

  <section class="st-pages">
    <article class="st-page">
      <span class="num">01 / Home</span>
      <h2>Say it once.</h2>
      <p>A large title, a short line and one action. No busy slider.</p>
      <div class="mini mini-a"></div>
    </article>
    <article class="st-page">
      <span class="num">02 / About</span>
      <h2>The short story.</h2>
      <p>Two paragraphs, one portrait and three facts. Enough to start a conversation.</p>
      <div class="mini mini-b"></div>
    </article>
    <article class="st-page">
      <span class="num">03 / Contact</span>
      <h2>Find the door.</h2>
      <p>Address, hours, email and a map in one place.</p>
      <div class="st-map"><span>52</span></div>
    </article>
  </section>
</main>
`,
    css: `
body {
  --bg: #101b2a;
  --fg: #f4f1e8;
  --muted: #a5aeb8;
  --line: rgba(244, 241, 232, 0.18);
  --card: #162334;
  --accent: #d94b36;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1160px; }
.st-hero { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 40px; align-items: end; padding: 70px 0 40px; border-bottom: 1px solid var(--line); }
.st-hero h1 { margin: 10px 0 0; font-size: clamp(48px, 7.5vw, 100px); line-height: 0.9; letter-spacing: -0.055em; }
.st-hero h1 em { font-family: Georgia, serif; font-weight: 400; color: #e3c7a0; }
.st-hero p { max-width: 36ch; margin: 0 0 6px; font-size: 15px; color: var(--muted); }
.st-pages { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 32px 0 12px; }
.st-page { display: flex; flex-direction: column; gap: 12px; min-height: 280px; padding: 20px; border: 1px solid var(--line); background: var(--card); }
.st-page .num { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; color: var(--muted); }
.st-page h2 { margin: 0; font-size: clamp(24px, 2.8vw, 36px); line-height: 1; }
.st-page p { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--muted); }
.st-page .mini { height: 64px; margin-top: auto; }
.mini-a { background: linear-gradient(135deg, #37485d, #1e2a39); }
.mini-b { background: linear-gradient(135deg, #7a5847, #2e211d); }
.st-map { position: relative; height: 90px; margin-top: auto; overflow: hidden; background: repeating-linear-gradient(35deg, transparent 0 24px, rgba(255, 255, 255, 0.08) 24px 26px), #0f2530; }
.st-map::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 45%, rgba(255, 255, 255, 0.18) 45% 47%, transparent 47%); }
.st-map span { position: absolute; left: 50%; top: 50%; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--accent); color: #fff; font-family: var(--font-mono); font-size: 10px; transform: translate(-50%, -50%); }
@media (max-width: 760px) { .st-hero { grid-template-columns: 1fr; } .st-pages { grid-template-columns: 1fr; } .st-page { min-height: 0; } }
`
  };

  demos.split = {
    brand: "HALF & HALF",
    mark: "H",
    nav: ["Work", "About", "Contact"],
    body: `
<main id="top">
  <section class="sp-cover">
    <div class="sp-art" role="img" aria-label="Abstract image panel"></div>
    <div class="sp-copy">
      <p class="demo-kicker">Split &middot; 3 pages</p>
      <h1>Two sides,<br><em>one story.</em></h1>
      <p class="demo-lede">A split-screen home with a large image on one side and the words on the other. Two short pages sit behind it.</p>
      <a class="demo-btn" href="#below">See the layout</a>
    </div>
  </section>

  <section id="below" class="sp-below">
    <div><span class="p-num">01 / Home</span><p>Image and type in balance.</p></div>
    <div><span class="p-num">02 / About</span><p>The same grid, a quieter image.</p></div>
    <div><span class="p-num">03 / Contact</span><p>A short form and the details.</p></div>
  </section>
</main>
`,
    css: `
body {
  --bg: #e9e3d8;
  --fg: #241c1a;
  --muted: #75685f;
  --line: rgba(36, 28, 26, 0.18);
  --card: #f7f2e9;
  --accent: #6f1f1c;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: none; padding: 0 0 40px; }
.demo-head { padding-left: clamp(20px, 4vw, 56px); padding-right: clamp(20px, 4vw, 56px); }
.sp-cover { display: grid; grid-template-columns: 1fr 1fr; min-height: 72vh; border-bottom: 1px solid var(--line); }
.sp-art { position: relative; min-height: 420px; background: linear-gradient(150deg, #1d2a27, #526857 55%, #d1b692); }
.sp-art::after { content: "THE IMAGE SIDE"; position: absolute; left: 24px; bottom: 20px; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; color: #fff; }
.sp-copy { display: flex; flex-direction: column; justify-content: center; padding: clamp(32px, 6vw, 80px); }
.sp-copy h1 { margin: 8px 0 20px; font-size: clamp(46px, 6.5vw, 92px); line-height: 0.9; letter-spacing: -0.06em; }
.sp-copy h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.sp-copy .demo-lede { max-width: 32ch; margin-bottom: 24px; font-size: 16px; }
.sp-below { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 32px clamp(20px, 4vw, 56px) 0; }
.sp-below div { padding-top: 12px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.sp-below p { margin: 6px 0 0; }
@media (max-width: 760px) { .sp-cover { grid-template-columns: 1fr; } .sp-art { min-height: 300px; } .sp-below { grid-template-columns: 1fr; } }
`
  };
})(window.webnexDemos);
