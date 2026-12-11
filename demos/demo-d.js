/* WebNex package demos — group D: Multilingual, Lookbook, Studio, Motion, Press. */
window.webnexDemos = window.webnexDemos || {};

(function (demos) {
  "use strict";

  demos.multilingual = {
    brand: "BETWEEN",
    mark: "B",
    nav: ["Start", "Story", "Contact"],
    body: `
<main id="top">
  <section class="ml-hero">
    <div class="ml-top">
      <p class="demo-kicker">Multilingual &middot; EN / DE</p>
      <div class="ml-switch" aria-label="Language">
        <button class="lang-btn is-on" type="button" data-lang="en">EN</button>
        <button class="lang-btn" type="button" data-lang="de">DE</button>
      </div>
    </div>
    <h1 data-en="Between<br><em>two places.</em>" data-de="Zwischen<br><em>zwei Orten.</em>">Between<br><em>two places.</em></h1>
    <p class="demo-lede" data-en="The same site in two languages, with a switch on every page. Nothing is hidden in a second menu." data-de="Die gleiche Seite in zwei Sprachen, mit einem Schalter auf jeder Seite. Nichts liegt in einem zweiten Men&uuml;.">The same site in two languages, with a switch on every page. Nothing is hidden in a second menu.</p>
    <a class="demo-btn" href="#copy" data-en="Read the story" data-de="Die Geschichte lesen">Read the story</a>
  </section>

  <section id="copy" class="ml-copy">
    <div>
      <p class="demo-kicker">EN</p>
      <h2 data-en="One site, two voices." data-de="Eine Seite, zwei Stimmen.">One site, two voices.</h2>
      <p data-en="We write both versions at the same time, side by side. The layout does not change when the language does." data-de="Wir schreiben beide Fassungen gleichzeitig, Seite an Seite. Das Layout bleibt bei einem Sprachwechsel gleich.">We write both versions at the same time, side by side. The layout does not change when the language does.</p>
    </div>
    <div>
      <p class="demo-kicker">DE</p>
      <h2 data-en="A switch, not a maze." data-de="Ein Schalter, kein Labyrinth.">A switch, not a maze.</h2>
      <p data-en="Every page has the switch in the same place. The URL stays clean, and the page keeps its place." data-de="Jede Seite hat den Schalter an derselben Stelle. Die Adresse bleibt sauber, und die Seite beh&auml;lt ihre Position.">Every page has the switch in the same place. The URL stays clean, and the page keeps its place.</p>
    </div>
  </section>
</main>
`,
    css: `
body {
  --bg: #f3f0e8;
  --fg: #151515;
  --muted: #68645b;
  --line: rgba(21, 21, 21, 0.18);
  --card: #fbf8f1;
  --accent: #1d3d2b;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1100px; }
.ml-top { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 30px; }
.ml-switch { display: inline-flex; border: 1px solid var(--line); }
.ml-switch button { padding: 7px 12px; border: 0; background: transparent; color: var(--muted); font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em; }
.ml-switch button.is-on { background: var(--fg); color: var(--bg); }
.ml-hero { padding: 64px 0 40px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.ml-hero h1 { max-width: 14ch; margin: 10px 0 20px; font-size: clamp(44px, 7.5vw, 98px); line-height: 0.9; letter-spacing: -0.06em; }
.ml-hero h1 em { font-family: Georgia, serif; font-weight: 400; }
.ml-hero .demo-lede { max-width: 44ch; margin-bottom: 24px; font-size: 16px; }
.ml-copy { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 5vw, 60px); padding: 34px 0; }
.ml-copy h2 { margin: 0 0 10px; font-size: clamp(22px, 2.6vw, 32px); line-height: 1.05; }
.ml-copy p { margin: 0; font-size: 13px; color: var(--muted); }
@media (max-width: 700px) { .ml-copy { grid-template-columns: 1fr; } }
`
  };

  demos.lookbook = {
    brand: "VOLUME",
    mark: "V",
    nav: ["Collection", "Contact"],
    body: `
<main id="top">
  <section class="lb-cover">
    <div class="lb-art" role="img" aria-label="Abstract lookbook cover"></div>
    <div class="lb-title">
      <p class="demo-kicker">Lookbook &middot; 60 pictures</p>
      <h1>Volume<br><em>Two.</em></h1>
      <p class="demo-lede">Large spreads in a slow sequence. The images set the pace; the text stays out of the way.</p>
      <a class="demo-btn" href="#spread">Open the lookbook</a>
    </div>
  </section>

  <section id="spread" class="lb-spread">
    <div class="lb-frame frame-a" data-label="01 / Form"><span>01 / Form</span></div>
    <div class="lb-frame frame-b" data-label="02 / Texture"><span>02 / Texture</span></div>
    <div class="lb-frame frame-c" data-label="03 / Light"><span>03 / Light</span></div>
    <div class="lb-frame frame-d" data-label="04 / Detail"><span>04 / Detail</span></div>
  </section>

  <div class="lb-note"><span>60 images in the full set</span><span>A made-up collection</span></div>
</main>
`,
    css: `
body {
  --bg: #ede7dc;
  --fg: #181512;
  --muted: #6d665b;
  --line: rgba(24, 21, 18, 0.16);
  --card: #f7f1e6;
  --accent: #bd4b2d;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: none; padding: 0 0 40px; }
.demo-head { padding-left: clamp(20px, 4vw, 56px); padding-right: clamp(20px, 4vw, 56px); }
.lb-cover { display: grid; grid-template-columns: 1.35fr 0.65fr; min-height: 68vh; border-bottom: 1px solid var(--line); }
.lb-art { position: relative; min-height: 380px; background: linear-gradient(150deg, #84907f, #3d4a3c 55%, #d9c8a6); }
.lb-art::after { content: "VOLUME / 02"; position: absolute; left: 20px; bottom: 18px; font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.16em; color: #fff; }
.lb-title { display: flex; flex-direction: column; justify-content: center; padding: clamp(26px, 4vw, 54px); }
.lb-title h1 { margin: 8px 0 16px; font-family: var(--font-head); font-weight: 400; font-size: clamp(50px, 8vw, 100px); line-height: 0.85; letter-spacing: -0.05em; }
.lb-title h1 em { color: var(--accent); }
.lb-title .demo-lede { max-width: 28ch; font-size: 14px; }
.lb-spread { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 1px; background: var(--line); }
.lb-frame { position: relative; min-height: 300px; overflow: hidden; }
.lb-frame span { position: absolute; left: 14px; bottom: 12px; z-index: 1; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: #fff; }
.frame-a { background: linear-gradient(145deg, #b5a68f, #5c4b3a 60%, #241b15); }
.frame-b { background: linear-gradient(145deg, #d6d2c4, #8b8d7c 60%, #3b3d35); }
.frame-c { background: linear-gradient(145deg, #c8d3d5, #6c8388 60%, #26363b); }
.frame-d { background: linear-gradient(145deg, #d8c6b7, #986b59 60%, #3f231b); }
.lb-note { display: flex; justify-content: space-between; gap: 20px; padding: 18px clamp(20px, 4vw, 56px); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
@media (max-width: 760px) { .lb-cover { grid-template-columns: 1fr; } .lb-art { min-height: 300px; } .lb-spread { grid-template-columns: 1fr; } }
`
  };

  demos.studio = {
    brand: "STUDIO NINE",
    mark: "9",
    nav: ["Work", "About"],
    body: `
<main id="top">
  <section class="sd-cover">
    <div class="sd-shot shot-a" data-label="01 / Room"></div>
    <div class="sd-shot shot-b" data-label="02 / Table"></div>
    <div class="sd-shot shot-c" data-label="03 / Wall"></div>
    <div class="sd-shot shot-d" data-label="04 / Light"></div>
    <div class="sd-overlay">
      <div>
        <p class="demo-kicker">Studio &middot; 9 pages</p>
        <h1>STUDIO<br>NINE.</h1>
      </div>
    </div>
  </section>

  <section class="sd-about">
    <p>A full-bleed gallery with quiet captions. The first screen is the work; the words come after.</p>
    <p>Four images shown here, 48 in the full set. No slider, no dots, no autoplay. Just a grid that stays out of the way.</p>
  </section>
</main>
`,
    css: `
body {
  --bg: #111211;
  --fg: #f1f1ed;
  --muted: #9c9e99;
  --line: rgba(241, 241, 237, 0.18);
  --card: #181a18;
  --accent: #e9ddc2;
  --accent-ink: #111211;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: none; padding: 0 0 30px; }
.demo-head { padding-left: clamp(20px, 4vw, 56px); padding-right: clamp(20px, 4vw, 56px); }
.sd-cover { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 1px; min-height: 70vh; background: var(--line); }
.sd-shot { position: relative; min-height: 280px; overflow: hidden; }
.sd-shot::after { content: attr(data-label); position: absolute; left: 14px; bottom: 12px; z-index: 1; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: #fff; opacity: 0; transition: opacity 0.2s ease; }
.sd-shot:hover::after { opacity: 1; }
.shot-a { background: linear-gradient(145deg, #333b34, #151a16); }
.shot-b { background: linear-gradient(145deg, #625341, #211b14); }
.shot-c { background: linear-gradient(145deg, #45474a, #191a1c); }
.shot-d { background: linear-gradient(145deg, #6c6250, #211d16); }
.sd-overlay { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; }
.sd-overlay div { padding: 24px 32px; text-align: center; background: rgba(17, 18, 17, 0.55); backdrop-filter: blur(4px); }
.sd-overlay h1 { margin: 6px 0 0; font-size: clamp(50px, 8vw, 100px); line-height: 0.9; letter-spacing: -0.06em; }
.sd-about { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; max-width: 1000px; margin: 0 auto; padding: 30px clamp(20px, 4vw, 56px) 0; }
.sd-about p { margin: 0; font-size: 13px; color: var(--muted); }
@media (max-width: 700px) { .sd-cover { grid-template-columns: 1fr; } .sd-overlay { position: static; background: var(--bg); } .sd-about { grid-template-columns: 1fr; } }
`
  };

  demos.motion = {
    brand: "DRIFT",
    mark: "D",
    nav: ["Motion", "Contact"],
    body: `
<main id="top">
  <section class="mo-hero">
    <p class="demo-kicker motion-reveal">Motion &middot; 9 pages</p>
    <h1 class="motion-reveal">Things<br><em>move.</em></h1>
    <p class="demo-lede motion-reveal">Sections reveal as you scroll. Not much, and not fast: just enough to make the page feel alive.</p>
    <a class="demo-btn motion-reveal" href="#panels">See the motion</a>
  </section>

  <section id="panels" class="mo-panels">
    <article class="mo-panel motion-reveal"><span class="num">01</span><h2>Enter once.</h2><p>A short lift and fade. Then it stays still.</p></article>
    <article class="mo-panel motion-reveal"><span class="num">02</span><h2>Keep it slow.</h2><p>No bounce, no spin, no scroll hijack.</p></article>
    <article class="mo-panel motion-reveal"><span class="num">03</span><h2>Respect the setting.</h2><p>Reduced motion turns all of it off.</p></article>
  </section>
</main>
`,
    css: `
body {
  --bg: #08090b;
  --fg: #f2f3f5;
  --muted: #9397a1;
  --line: rgba(242, 243, 245, 0.16);
  --card: #111318;
  --accent: #5b7cff;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.mo-hero { display: flex; flex-direction: column; justify-content: center; min-height: 66vh; padding: 64px 0 40px; border-bottom: 1px solid var(--line); }
.mo-hero h1 { margin: 10px 0 20px; font-size: clamp(50px, 10vw, 128px); line-height: 0.85; letter-spacing: -0.07em; }
.mo-hero h1 em { color: var(--accent); }
.mo-panels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 24px 0 10px; }
.mo-panel { display: flex; flex-direction: column; justify-content: space-between; min-height: 220px; padding: 22px; border: 1px solid var(--line); background: var(--card); }
.mo-panel .num { font-family: var(--font-mono); font-size: 10px; color: var(--accent); }
.mo-panel h2 { margin: 32px 0 10px; font-size: clamp(22px, 2.6vw, 30px); line-height: 1; }
.mo-panel p { margin: 0; font-size: 12px; color: var(--muted); }
@media (max-width: 760px) { .mo-panels { grid-template-columns: 1fr; } .mo-panel { min-height: 0; } }
`
  };

  demos.press = {
    brand: "PRESSROOM",
    mark: "P",
    nav: ["Facts", "Logos", "Contact"],
    body: `
<main id="top">
  <section class="pr-head">
    <div>
      <p class="demo-kicker">Press &middot; 10 pages</p>
      <h1>Everything<br><em>on record.</em></h1>
    </div>
    <div class="pr-actions">
      <a class="demo-btn" href="#top">Download logo pack</a>
      <a class="demo-btn demo-btn--ghost" href="#top">Fact sheet</a>
    </div>
  </section>

  <section class="pr-grid">
    <div class="pr-facts">
      <p class="p-num">The short version</p>
      <table>
        <tr><th>Founded</th><td>2019, Berlin</td></tr>
        <tr><th>People</th><td>Two</td></tr>
        <tr><th>Work</th><td>Websites, identity, type</td></tr>
        <tr><th>Clients</th><td>Small teams, long projects</td></tr>
        <tr><th>Press</th><td>press@example.com</td></tr>
      </table>
      <p class="demo-note">Demo facts. The figures are made up.</p>
    </div>
    <div>
      <p class="p-num">Logos</p>
      <div class="pr-logos">
        <div class="pr-logo">HARROW</div>
        <div class="pr-logo pr-logo--light">Harrow</div>
        <div class="pr-logo pr-logo--mark">H</div>
        <div class="pr-logo pr-logo--box">HARROW<br>STUDIO</div>
      </div>
    </div>
  </section>
</main>
`,
    css: `
body {
  --bg: #f5f4f1;
  --fg: #111111;
  --muted: #666666;
  --line: rgba(17, 17, 17, 0.16);
  --card: #ffffff;
  --accent: #c92f27;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1180px; }
.pr-head { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 30px; align-items: end; padding: 64px 0 34px; border-bottom: 2px solid var(--fg); }
.pr-head h1 { margin: 8px 0 0; font-size: clamp(46px, 7.5vw, 96px); line-height: 0.88; letter-spacing: -0.06em; }
.pr-head h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.pr-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; }
.pr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 4vw, 48px); padding: 28px 0; }
.pr-facts table { width: 100%; border-collapse: collapse; font-size: 13px; }
.pr-facts th, .pr-facts td { padding: 10px 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
.pr-facts th { width: 38%; font-family: var(--font-mono); font-size: 9px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.pr-facts .demo-note { margin-top: 16px; }
.pr-logos { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 8px; border: 1px solid var(--line); background: var(--line); }
.pr-logo { display: grid; place-items: center; min-height: 112px; padding: 12px; background: var(--bg); font-family: var(--font-head); font-size: 20px; font-weight: 800; letter-spacing: -0.03em; text-align: center; }
.pr-logo--light { background: #fff; font-weight: 400; font-style: italic; font-family: Georgia, serif; }
.pr-logo--mark { background: var(--fg); color: var(--bg); font-size: 40px; }
.pr-logo--box { background: var(--accent); color: #fff; font-size: 14px; line-height: 1.2; }
@media (max-width: 760px) { .pr-head, .pr-grid { grid-template-columns: 1fr; } .pr-head { display: block; } .pr-actions { justify-content: flex-start; margin-top: 22px; } }
`
  };
})(window.webnexDemos);
