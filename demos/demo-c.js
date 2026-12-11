/* WebNex package demos — group C: Directory, Business, Video, Audio, Timeline. */
window.webnexDemos = window.webnexDemos || {};

(function (demos) {
  "use strict";

  demos.directory = {
    brand: "THE REGISTER",
    mark: "R",
    nav: ["A&ndash;Z", "Submit"],
    body: `
<main id="top">
  <section class="dr-head">
    <div>
      <p class="demo-kicker">Directory &middot; 5 pages</p>
      <h1>The list.</h1>
    </div>
    <p>Eight entries, one index, no extra noise.</p>
  </section>

  <section class="dr-list">
    <a class="dr-row" href="#top"><span class="num">01</span><h2>Arden &amp; Co.</h2><p>Objects for the table</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">02</span><h2>Bramble</h2><p>Paper and print</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">03</span><h2>Cove</h2><p>Lighting</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">04</span><h2>Dune</h2><p>Textiles</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">05</span><h2>Elm</h2><p>Furniture</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">06</span><h2>Field</h2><p>Outdoor goods</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">07</span><h2>Grain</h2><p>Kitchen tools</p><span class="arrow">&nearr;</span></a>
    <a class="dr-row" href="#top"><span class="num">08</span><h2>Hollow</h2><p>Glassware</p><span class="arrow">&nearr;</span></a>
  </section>
</main>
`,
    css: `
body {
  --bg: #f7f3ea;
  --fg: #1c1914;
  --muted: #6e6759;
  --line: rgba(28, 25, 20, 0.18);
  --card: #fffdf7;
  --accent: #7a2232;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: Georgia, "Times New Roman", serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1100px; }
.dr-head { display: flex; justify-content: space-between; align-items: end; gap: 20px; padding: 64px 0 26px; border-bottom: 2px solid var(--fg); }
.dr-head h1 { margin: 0; font-family: var(--font-head); font-weight: 400; font-size: clamp(50px, 8vw, 100px); line-height: 0.9; letter-spacing: -0.05em; }
.dr-head p { max-width: 24ch; margin: 0; font-size: 13px; color: var(--muted); }
.dr-list { margin-top: 10px; }
.dr-row { display: grid; grid-template-columns: 40px 1.4fr 1fr 20px; gap: 16px; align-items: baseline; padding: 16px 0; border-bottom: 1px solid var(--line); text-decoration: none; transition: background 0.18s ease, padding 0.18s ease; }
.dr-row:hover { padding-left: 10px; background: var(--card); }
.dr-row .num { font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
.dr-row h2 { margin: 0; font-family: var(--font-head); font-weight: 400; font-size: clamp(20px, 2.6vw, 30px); line-height: 1; }
.dr-row p { margin: 0; font-size: 12px; color: var(--muted); }
.dr-row .arrow { color: var(--accent); }
@media (max-width: 700px) { .dr-head { display: block; } .dr-head p { margin-top: 14px; } .dr-row { grid-template-columns: 28px 1fr 16px; } .dr-row p { display: none; } }
`
  };

  demos.business = {
    brand: "WREN WORKS",
    mark: "W",
    nav: ["Home", "Services", "About", "Work", "FAQ", "Contact"],
    body: `
<main id="top">
  <section class="bs-hero">
    <div>
      <p class="demo-kicker">Business &middot; 6 pages</p>
      <h1>Nothing<br><em>missing.</em></h1>
    </div>
    <p>Home, services, about, work, FAQ and contact. Six common sections, one clear order.</p>
  </section>

  <section class="bs-index">
    <a class="bs-cell" href="#top"><span>01 / Home</span><h2>One clear start.</h2><p>A short line, a picture and the next step.</p><span class="arrow">Open &rarr;</span></a>
    <a class="bs-cell" href="#top"><span>02 / Services</span><h2>What you get.</h2><p>Three offers, each with a short list.</p><span class="arrow">Open &rarr;</span></a>
    <a class="bs-cell" href="#top"><span>03 / About</span><h2>Who is behind it.</h2><p>The story, the faces and the values.</p><span class="arrow">Open &rarr;</span></a>
    <a class="bs-cell" href="#top"><span>04 / Work</span><h2>Proof.</h2><p>Six examples with a short caption.</p><span class="arrow">Open &rarr;</span></a>
    <a class="bs-cell" href="#top"><span>05 / FAQ</span><h2>Good questions.</h2><p>Eight answers in an open list.</p><span class="arrow">Open &rarr;</span></a>
    <a class="bs-cell" href="#top"><span>06 / Contact</span><h2>Start here.</h2><p>Form, email and a map.</p><span class="arrow">Open &rarr;</span></a>
  </section>
</main>
`,
    css: `
body {
  --bg: #0e2233;
  --fg: #f1f4f1;
  --muted: #9fb0b8;
  --line: rgba(241, 244, 241, 0.18);
  --card: #132b3e;
  --accent: #3ac7a0;
  --accent-ink: #0e2233;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1200px; }
.bs-hero { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 30px; align-items: end; padding: 64px 0 34px; border-bottom: 1px solid var(--line); }
.bs-hero h1 { margin: 8px 0 0; font-size: clamp(46px, 7vw, 92px); line-height: 0.9; letter-spacing: -0.06em; }
.bs-hero h1 em { color: var(--accent); }
.bs-hero p { margin: 0; font-size: 14px; color: var(--muted); }
.bs-index { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin-top: 24px; border: 1px solid var(--line); background: var(--line); }
.bs-cell { display: flex; flex-direction: column; justify-content: space-between; min-height: 160px; padding: 20px; background: var(--bg); color: var(--fg); text-decoration: none; }
.bs-cell:hover { background: var(--card); }
.bs-cell span { font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; color: var(--muted); }
.bs-cell h2 { margin: 8px 0; font-size: clamp(20px, 2.4vw, 28px); line-height: 1; }
.bs-cell p { margin: 0; font-size: 11.5px; color: var(--muted); }
.bs-cell .arrow { margin-top: 14px; color: var(--accent); }
@media (max-width: 760px) { .bs-hero { grid-template-columns: 1fr; } .bs-index { grid-template-columns: 1fr 1fr; } }
@media (max-width: 440px) { .bs-index { grid-template-columns: 1fr; } }
`
  };

  demos.video = {
    brand: "FRAME 24",
    mark: "F",
    nav: ["Films", "Info"],
    body: `
<main id="top">
  <section class="vd-hero">
    <div class="vd-screen">
      <button class="vd-play" type="button" aria-label="Play demo film">&#9654;</button>
      <span class="vd-time">01:42</span>
    </div>
    <div class="vd-copy">
      <p class="demo-kicker">Video &middot; 6 pages</p>
      <h1>One film<br><em>first.</em></h1>
      <p class="demo-lede">A video wall that puts one film in front. The rest wait in a short list below.</p>
      <a class="demo-btn" href="#films">Watch the film</a>
    </div>
  </section>

  <section id="films" class="vd-strip">
    <a class="vd-film film-a" href="#top"><span>02 / Slow room &middot; 00:58</span></a>
    <a class="vd-film film-b" href="#top"><span>03 / Daylight &middot; 01:12</span></a>
    <a class="vd-film film-c" href="#top"><span>04 / Still &middot; 00:46</span></a>
  </section>
</main>
`,
    css: `
body {
  --bg: #0b0b0b;
  --fg: #f4f2ec;
  --muted: #9b9891;
  --line: rgba(244, 242, 236, 0.18);
  --card: #151514;
  --accent: #e5483f;
  --accent-ink: #ffffff;
  --radius: 2px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1280px; }
.vd-hero { display: grid; grid-template-columns: 1.35fr 0.65fr; gap: clamp(24px, 4vw, 50px); align-items: end; padding: 36px 0 26px; }
.vd-screen { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid var(--line); background: linear-gradient(145deg, #22252a, #0d0e10 55%, #4b2320); }
.vd-screen::after { content: ""; position: absolute; inset: 0; background: radial-gradient(60% 80% at 70% 35%, rgba(229, 72, 63, 0.35), transparent 60%); }
.vd-play { position: absolute; left: 50%; top: 50%; z-index: 2; width: 74px; height: 74px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.7); background: rgba(0, 0, 0, 0.25); color: #fff; font-size: 20px; cursor: pointer; transform: translate(-50%, -50%); backdrop-filter: blur(4px); }
.vd-time { position: absolute; right: 12px; bottom: 10px; z-index: 2; font-family: var(--font-mono); font-size: 10px; color: #fff; }
.vd-copy h1 { margin: 8px 0 14px; font-size: clamp(40px, 5.6vw, 78px); line-height: 0.9; letter-spacing: -0.055em; }
.vd-copy h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.vd-copy .demo-lede { font-size: 14px; }
.vd-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 0 0 20px; }
.vd-film { position: relative; display: flex; flex-direction: column; justify-content: flex-end; aspect-ratio: 4 / 3; padding: 14px; overflow: hidden; border: 1px solid var(--line); color: #fff; font-family: var(--font-mono); font-size: 10px; text-decoration: none; }
.vd-film::before { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.55), transparent 60%); }
.vd-film span { position: relative; z-index: 1; }
.film-a { background: linear-gradient(145deg, #2d3b3a, #15201f); }
.film-b { background: linear-gradient(145deg, #5a4a37, #211811); }
.film-c { background: linear-gradient(145deg, #37363f, #131218); }
@media (max-width: 760px) { .vd-hero { grid-template-columns: 1fr; } .vd-strip { grid-template-columns: 1fr; } }
`
  };

  demos.audio = {
    brand: "SIDE B",
    mark: "S",
    nav: ["Episodes", "Subscribe"],
    body: `
<main id="top">
  <section class="au-hero">
    <div>
      <p class="demo-kicker">Audio &middot; 7 pages</p>
      <h1>Press play.<br><em>Stay a while.</em></h1>
    </div>
    <div>
      <div class="wave" aria-hidden="true"><span style="height:22%"></span><span style="height:48%"></span><span style="height:72%"></span><span style="height:36%"></span><span style="height:88%"></span><span style="height:54%"></span><span style="height:30%"></span><span style="height:64%"></span><span style="height:96%"></span><span style="height:44%"></span><span style="height:76%"></span><span style="height:28%"></span><span style="height:58%"></span><span style="height:84%"></span><span style="height:40%"></span><span style="height:68%"></span><span style="height:24%"></span><span style="height:52%"></span><span style="height:80%"></span><span style="height:34%"></span><span style="height:62%"></span><span style="height:90%"></span><span style="height:46%"></span><span style="height:70%"></span></div>
      <p class="demo-note">Episode 24 &middot; 38 min &middot; a made-up show</p>
    </div>
  </section>

  <section id="episodes">
    <ul class="au-list">
      <li class="au-row"><span class="num">24</span><div><h2>The long way round</h2><p>A conversation about the route, not the arrival.</p></div><span class="dur">38:12</span><button class="au-play" type="button" aria-label="Play episode 24">&#9654;</button></li>
      <li class="au-row"><span class="num">23</span><div><h2>One room, one table</h2><p>Small spaces and the people who keep them.</p></div><span class="dur">31:05</span><button class="au-play" type="button" aria-label="Play episode 23">&#9654;</button></li>
      <li class="au-row"><span class="num">22</span><div><h2>Notes on quiet</h2><p>What gets lost when everything gets louder.</p></div><span class="dur">27:44</span><button class="au-play" type="button" aria-label="Play episode 22">&#9654;</button></li>
      <li class="au-row"><span class="num">21</span><div><h2>The second draft</h2><p>Why the first version is rarely the one.</p></div><span class="dur">35:18</span><button class="au-play" type="button" aria-label="Play episode 21">&#9654;</button></li>
      <li class="au-row"><span class="num">20</span><div><h2>A short walk</h2><p>Twenty minutes outside, one recorder.</p></div><span class="dur">19:50</span><button class="au-play" type="button" aria-label="Play episode 20">&#9654;</button></li>
    </ul>
  </section>
</main>
`,
    css: `
body {
  --bg: #171018;
  --fg: #f4ecf4;
  --muted: #b1a2b2;
  --line: rgba(244, 236, 244, 0.16);
  --card: #211726;
  --accent: #d9a5ff;
  --accent-ink: #171018;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1100px; }
.au-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: end; padding: 64px 0 34px; border-bottom: 1px solid var(--line); }
.au-hero h1 { margin: 8px 0 0; font-size: clamp(44px, 6.8vw, 88px); line-height: 0.9; letter-spacing: -0.06em; }
.au-hero h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.wave { display: flex; align-items: center; gap: 4px; height: 120px; }
.wave span { flex: 1; border-radius: 2px; background: var(--accent); opacity: 0.75; }
.au-list { list-style: none; margin: 10px 0 0; padding: 0; }
.au-row { display: grid; grid-template-columns: 42px 1fr 70px 34px; gap: 14px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line); }
.au-row .num { font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
.au-row h2 { margin: 0 0 2px; font-size: 17px; }
.au-row p { margin: 0; font-size: 11.5px; color: var(--muted); }
.au-row .dur { text-align: right; font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
.au-play { width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--line); background: transparent; color: var(--fg); font-size: 10px; cursor: pointer; }
.au-play:hover { border-color: var(--accent); background: var(--accent); color: var(--accent-ink); }
@media (max-width: 700px) { .au-hero { grid-template-columns: 1fr; } .au-row { grid-template-columns: 30px 1fr 60px 30px; } }
`
  };

  demos.timeline = {
    brand: "SINCE",
    mark: "S",
    nav: ["Story", "Now"],
    body: `
<main id="top">
  <section class="tl-head">
    <p class="demo-kicker">Timeline &middot; 7 pages</p>
    <h1>From then<br><em>to now.</em></h1>
  </section>

  <section class="tl-track">
    <article class="tl-item"><span class="year">2019</span><h2>The first table.</h2><p>One room, one product and a notebook of names.</p></article>
    <article class="tl-item"><span class="year">2020</span><h2>A quiet year.</h2><p>We make less, and write the first proper catalogue.</p></article>
    <article class="tl-item"><span class="year">2022</span><h2>A second room.</h2><p>The range grows from four objects to twelve.</p></article>
    <article class="tl-item"><span class="year">2023</span><h2>Paper and glass.</h2><p>Two new materials, one small collection.</p></article>
    <article class="tl-item"><span class="year">2025</span><h2>The archive.</h2><p>Every old piece gets a page and a date.</p></article>
    <article class="tl-item"><span class="year">2026</span><h2>This site.</h2><p>Seven pages, in order, with room for the next step.</p></article>
  </section>
</main>
`,
    css: `
body {
  --bg: #f2efe8;
  --fg: #1b2333;
  --muted: #697184;
  --line: rgba(27, 35, 51, 0.16);
  --card: #fffdf8;
  --accent: #2d53d8;
  --accent-ink: #ffffff;
  --radius: 0px;
  --font-head: "Archivo", sans-serif;
  --font-body: "Archivo", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
.demo-site { max-width: 1000px; }
.tl-head { padding: 64px 0 30px; border-bottom: 1px solid var(--line); }
.tl-head h1 { margin: 8px 0 0; font-size: clamp(46px, 7vw, 92px); line-height: 0.9; letter-spacing: -0.06em; }
.tl-head h1 em { font-family: Georgia, serif; font-weight: 400; color: var(--accent); }
.tl-track { position: relative; max-width: 760px; margin: 30px auto 0; padding: 10px 0 30px; }
.tl-track::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: var(--line); }
.tl-item { position: relative; width: 50%; padding: 0 34px 34px 0; }
.tl-item:nth-child(even) { margin-left: 50%; padding: 0 0 34px 34px; }
.tl-item::before { content: ""; position: absolute; right: -5px; top: 6px; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); }
.tl-item:nth-child(even)::before { left: -4px; right: auto; }
.tl-item .year { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; color: var(--accent); }
.tl-item h2 { margin: 6px 0 8px; font-size: clamp(20px, 2.4vw, 28px); line-height: 1.1; }
.tl-item p { margin: 0; font-size: 13px; color: var(--muted); }
@media (max-width: 700px) { .tl-track::before { left: 8px; } .tl-item, .tl-item:nth-child(even) { width: 100%; margin: 0; padding: 0 0 26px 28px; } .tl-item::before, .tl-item:nth-child(even)::before { left: 4px; right: auto; } }
`
  };
})(window.webnexDemos);
