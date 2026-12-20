"use client";

import { useEffect } from "react";

const MARKUP = `<style>
  :root{
    --obsidian:#05070a;
    --panel:#0a0f16;
    --panel-2:#0d141d;
    --line:rgba(0,240,255,.14);
    --cyan:#00f0ff;
    --amber:#ffb800;
    --emerald:#00ff94;
    --violet:#7b8cff;
    --text:#d7e6ef;
    --muted:#6c8496;
    --mono:"SFMono-Regular",ui-monospace,"JetBrains Mono","Cascadia Code",Consolas,monospace;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,Helvetica,Arial,sans-serif;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    background:
      radial-gradient(1200px 700px at 76% -10%,rgba(0,240,255,.10),transparent 60%),
      radial-gradient(900px 600px at 8% 110%,rgba(123,140,255,.10),transparent 60%),
      var(--obsidian);
    color:var(--text);
    font-family:var(--sans);
    -webkit-font-smoothing:antialiased;
    overflow-x:hidden;
  }
  a{color:var(--cyan);text-decoration:none}
  .mono{font-family:var(--mono)}
  .sim-banner{
    position:fixed;top:0;left:0;right:0;z-index:60;
    display:flex;gap:10px;align-items:center;justify-content:center;
    padding:7px 14px;font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;
    text-transform:uppercase;color:#04131a;background:linear-gradient(90deg,var(--amber),#ffd35c);
    box-shadow:0 2px 24px rgba(255,184,0,.25);
  }
  .sim-banner b{font-weight:800}
  .wrap{max-width:1240px;margin:0 auto;padding:58px 22px 60px}
  /* ---------- nav ---------- */
  header.top{
    display:flex;align-items:center;justify-content:space-between;gap:18px;
    padding:6px 0 26px;flex-wrap:wrap;
  }
  .brand{display:flex;align-items:center;gap:12px}
  .brand .mark{
    width:36px;height:36px;border-radius:9px;position:relative;
    background:conic-gradient(from 200deg,var(--cyan),var(--violet),var(--emerald),var(--cyan));
    box-shadow:0 0 22px rgba(0,240,255,.5);
  }
  .brand .mark:after{content:"";position:absolute;inset:4px;border-radius:6px;background:var(--obsidian)}
  .brand .mark:before{content:"A";position:absolute;inset:0;display:grid;place-items:center;font-family:var(--mono);font-weight:800;font-size:18px;color:var(--cyan);z-index:2}
  .brand h1{font-size:17px;margin:0;letter-spacing:.26em;font-family:var(--mono);font-weight:700}
  .brand small{display:block;color:var(--muted);font-size:10.5px;letter-spacing:.2em;margin-top:2px}
  .top-right{display:flex;align-items:center;gap:14px}
  .status-pill{
    display:flex;align-items:center;gap:8px;font-family:var(--mono);font-size:11px;
    color:var(--emerald);border:1px solid rgba(0,255,148,.28);border-radius:999px;padding:6px 11px;
    background:rgba(0,255,148,.05);
  }
  .dot{width:7px;height:7px;border-radius:50%;background:var(--emerald);box-shadow:0 0 10px var(--emerald);animation:pulse 1.8s infinite}
  @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.72)}}
  .energy-wheel{position:fixed;top:56px;right:20px;z-index:55;width:88px;height:88px;filter:drop-shadow(0 0 14px rgba(0,240,255,.35))}
  .energy-wheel .label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:var(--mono);font-size:9px;color:var(--cyan);letter-spacing:.08em;text-align:center;line-height:1.15}
  /* ---------- hero ---------- */
  .hero{display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:center;padding:18px 0 40px}
  .eyebrow{font-family:var(--mono);font-size:11.5px;letter-spacing:.24em;color:var(--cyan);text-transform:uppercase;margin-bottom:14px}
  .hero h2{font-size:clamp(30px,4.4vw,52px);line-height:1.03;margin:0 0 18px;font-weight:800;letter-spacing:-.02em}
  .hero h2 .grad{background:linear-gradient(100deg,var(--cyan),var(--violet) 55%,var(--emerald));-webkit-background-clip:text;background-clip:text;color:transparent}
  .hero p.lede{color:#a9c0cf;font-size:16.5px;line-height:1.62;max-width:56ch}
  .hero .thesis{font-family:var(--mono);font-size:12.5px;color:var(--amber);margin-top:18px;border-left:2px solid var(--amber);padding-left:12px;line-height:1.6}
  .hero-cta{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap}
  .btn{cursor:pointer;border:none;font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;padding:12px 18px;border-radius:9px;text-transform:uppercase}
  .btn.primary{background:linear-gradient(100deg,var(--cyan),#37baff);color:#021016;font-weight:800;box-shadow:0 0 30px rgba(0,240,255,.35)}
  .btn.ghost{background:transparent;color:var(--text);border:1px solid var(--line)}
  .btn:hover{transform:translateY(-1px)}
  /* ---------- face ---------- */
  .face-stage{position:relative;min-height:430px;display:grid;place-items:center}
  .face-glow{position:absolute;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(0,240,255,.22),transparent 64%);filter:blur(6px);animation:breathe 5s ease-in-out infinite}
  @keyframes breathe{0%,100%{transform:scale(.94);opacity:.7}50%{transform:scale(1.05);opacity:1}}
  .face-rings{position:absolute;width:340px;height:340px;border-radius:50%;border:1px solid rgba(0,240,255,.18)}
  .face-rings.r2{width:420px;height:420px;border-color:rgba(123,140,255,.12);animation:spin 32s linear infinite}
  .face-rings.r3{width:500px;height:500px;border-style:dashed;border-color:rgba(0,255,148,.10);animation:spin 48s linear infinite reverse}
  @keyframes spin{to{transform:rotate(360deg)}}
  .face-svg{width:290px;height:340px;position:relative;z-index:3}
  .waveform{position:absolute;bottom:6px;left:50%;transform:translateX(-50%);display:flex;align-items:flex-end;gap:3px;height:44px;z-index:3}
  .waveform i{display:block;width:3px;border-radius:2px;background:linear-gradient(var(--cyan),var(--violet));animation:wave 1.1s ease-in-out infinite}
  @keyframes wave{0%,100%{height:6px;opacity:.5}50%{height:40px;opacity:1}}
  .face-caption{position:absolute;bottom:-6px;font-family:var(--mono);font-size:10px;letter-spacing:.18em;color:var(--muted);text-transform:uppercase}
  /* ---------- panels ---------- */
  section.block{padding:34px 0;border-top:1px solid var(--line)}
  .sec-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:22px;flex-wrap:wrap}
  .sec-head h3{margin:0;font-size:22px;letter-spacing:.02em}
  .sec-head .kicker{font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--cyan);text-transform:uppercase}
  .grid{display:grid;gap:16px}
  .g3{grid-template-columns:repeat(3,1fr)}
  .g2{grid-template-columns:repeat(2,1fr)}
  .card{
    background:linear-gradient(180deg,var(--panel),var(--panel-2));
    border:1px solid var(--line);border-radius:14px;padding:18px;
    position:relative;overflow:hidden;
  }
  .card:before{content:"";position:absolute;inset:0 0 auto 0;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);opacity:.5}
  .card h4{margin:0 0 6px;font-size:14px;letter-spacing:.02em}
  .card .sub{color:var(--muted);font-size:12.5px;line-height:1.5}
  .metric{font-family:var(--mono);font-size:26px;font-weight:800;margin:10px 0 2px}
  .metric.cy{color:var(--cyan)} .metric.am{color:var(--amber)} .metric.em{color:var(--emerald)}
  /* ---------- onboarding ---------- */
  .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;counter-reset:s}
  .step{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px;position:relative}
  .step .n{font-family:var(--mono);font-size:11px;color:var(--cyan);letter-spacing:.16em;margin-bottom:8px}
  .step h5{margin:0 0 6px;font-size:14px}
  .step p{margin:0;color:var(--muted);font-size:12.5px;line-height:1.5}
  .territory{margin-top:18px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
  .territory label{font-family:var(--mono);font-size:11px;letter-spacing:.14em;color:var(--muted);text-transform:uppercase;width:100%}
  .chips{display:flex;gap:8px;flex-wrap:wrap}
  .chip{font-family:var(--mono);font-size:11.5px;padding:7px 11px;border-radius:999px;border:1px solid var(--line);color:var(--text);background:rgba(0,240,255,.04);cursor:pointer}
  .chip:hover,.chip.on{border-color:var(--cyan);color:var(--cyan);box-shadow:0 0 16px rgba(0,240,255,.18)}
  .territory input{
    flex:1;min-width:200px;background:#060b11;border:1px solid var(--line);border-radius:9px;
    color:var(--text);font-family:var(--mono);font-size:13px;padding:11px 13px;outline:none;
  }
  .territory input:focus{border-color:var(--cyan);box-shadow:0 0 0 3px rgba(0,240,255,.12)}
  .territory .btn{padding:11px 16px}
  .hint{font-family:var(--mono);font-size:10.5px;color:var(--muted);letter-spacing:.06em;width:100%}
  /* ---------- map ---------- */
  .map-shell{position:relative;background:#060b11;border:1px solid var(--line);border-radius:14px;overflow:hidden;min-height:380px}
  #gridmap{display:block;width:100%;height:400px}
  .map-overlay{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,transparent 40%,rgba(5,7,10,.55) 100%)}
  .map-legend{position:absolute;left:14px;bottom:14px;font-family:var(--mono);font-size:10.5px;color:var(--muted);display:grid;gap:5px}
  .map-legend span{display:flex;align-items:center;gap:7px}
  .lg{width:9px;height:9px;border-radius:2px;display:inline-block}
  .map-badge{position:absolute;top:14px;right:14px;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;color:var(--cyan);border:1px solid var(--line);border-radius:8px;padding:6px 9px;background:rgba(0,240,255,.05)}
  .reveal-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:16px}
  .ev-card{cursor:pointer;transition:.15s}
  .ev-card:hover{border-color:rgba(0,240,255,.5);transform:translateY(-2px)}
  .ev-card.sel{border-color:var(--emerald);box-shadow:0 0 0 1px rgba(0,255,148,.4),0 0 26px rgba(0,255,148,.12)}
  .ev-row{display:flex;justify-content:space-between;font-family:var(--mono);font-size:11.5px;color:var(--muted);margin-top:6px}
  .ev-row b{color:var(--text)}
  /* ---------- graph ---------- */
  .graph-shell{background:#060b11;border:1px solid var(--line);border-radius:14px;overflow:hidden}
  #nodegraph{display:block;width:100%;height:360px}
  /* ---------- levels / tiers ---------- */
  .seg{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--panel)}
  .seg button{background:transparent;border:none;color:var(--muted);font-family:var(--mono);font-size:11.5px;letter-spacing:.05em;padding:9px 14px;cursor:pointer}
  .seg button.on{background:rgba(0,240,255,.14);color:var(--cyan)}
  .level-body{margin-top:16px;display:grid;grid-template-columns:1.2fr .8fr;gap:14px}
  .feed{font-family:var(--mono);font-size:12px;line-height:1.9;color:#a9c0cf;background:#060b11;border:1px solid var(--line);border-radius:12px;padding:16px;min-height:150px}
  .feed .t{color:var(--cyan)}
  .feed .g{color:var(--emerald)}
  .feed .a{color:var(--amber)}
  .meter{height:10px;border-radius:999px;background:#0c141d;border:1px solid var(--line);overflow:hidden;margin-top:8px}
  .meter > i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--emerald));width:0;transition:width 1.2s ease}
  /* ---------- footer ---------- */
  footer{border-top:1px solid var(--line);margin-top:30px;padding:26px 0 10px;color:var(--muted);font-size:12px;line-height:1.7}
  footer b{color:var(--text)}
  .ticker{font-family:var(--mono);font-size:11.5px;color:var(--muted);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:10px 0;overflow:hidden;white-space:nowrap;margin:8px 0}
  .ticker span{display:inline-block;padding-left:100%;animation:scroll 26s linear infinite}
  @keyframes scroll{to{transform:translateX(-100%)}}
  .micro{font-family:var(--mono);font-size:10px;color:#4b6273;letter-spacing:.08em;text-transform:uppercase}
  @media (max-width:900px){
    .hero{grid-template-columns:1fr;gap:10px}
    .g3,.g2,.steps,.reveal-cards,.level-body{grid-template-columns:1fr}
    .energy-wheel{display:none}
    .face-stage{min-height:360px}
    .face-rings.r3{width:400px;height:400px}
  }
  @media (prefers-reduced-motion:reduce){
    *{animation:none!important;transition:none!important}
    .ticker span{padding-left:0}
  }
</style>
<div class="sim-banner" role="status"><b>Simulation</b> — synthetic sample data · not your business · no mic, camera, location, accounts or backend</div>

<svg class="energy-wheel" viewBox="0 0 100 100" aria-label="Energy wheel (simulated)">
  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(0,240,255,.16)" stroke-width="1"/>
  <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(0,240,255,.10)" stroke-width="1"/>
  <circle id="wheelArc" cx="50" cy="50" r="34" fill="none" stroke="url(#wg)" stroke-width="5"
          stroke-linecap="round" stroke-dasharray="213.6" stroke-dashoffset="60" transform="rotate(-90 50 50)"/>
  <defs>
    <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#00f0ff"/><stop offset="1" stop-color="#00ff94"/>
    </linearGradient>
  </defs>
  <text x="50" y="48" text-anchor="middle" fill="#00f0ff" font-family="monospace" font-size="8" letter-spacing="1">ENERGY</text>
  <text x="50" y="60" text-anchor="middle" fill="#00ff94" font-family="monospace" font-size="10" font-weight="bold">72%</text>
</svg>

<div class="wrap">
  <header class="top">
    <div class="brand">
      <div class="mark" aria-hidden="true"></div>
      <div>
        <h1>ANVIL&nbsp;OS</h1>
        <small>ENERGY-GRID COMMAND SYSTEM</small>
      </div>
    </div>
    <div class="top-right">
      <div class="status-pill"><span class="dot"></span> 5 AGENTS LIVE · SAMPLE</div>
      <button class="btn ghost" data-scroll="#command">Open command center</button>
    </div>
  </header>

  <!-- HERO + FACE -->
  <section class="hero">
    <div>
      <div class="eyebrow">Speculative interface · front-end only</div>
      <h2>The autonomous <span class="grad">operating system</span> for electrical contractors.</h2>
      <p class="lede">
        Electricity is the substrate of the AI economy. Every data centre, heat pump and EV charger
        terminates in a licensed electrician. ANVIL OS treats your crew as the physical execution
        layer of the grid — routing demand, pricing margin and dispatching work before the phone rings.
      </p>
      <div class="thesis">THESIS — the bottleneck of electrification is not capital or demand. It is qualified hands and the routing of those hands to the highest-margin grid pressure.</div>
      <div class="hero-cta">
        <button class="btn primary" data-scroll="#onboard">Begin simulated onboarding</button>
        <button class="btn ghost" data-scroll="#territory">Reveal a synthetic territory</button>
      </div>
    </div>
    <div class="face-stage" aria-label="Holographic assistant face (simulated)">
      <div class="face-glow"></div>
      <div class="face-rings"></div>
      <div class="face-rings r2"></div>
      <div class="face-rings r3"></div>
      <svg class="face-svg" viewBox="0 0 200 240" aria-hidden="true">
        <defs>
          <radialGradient id="fg" cx="50%" cy="42%" r="62%">
            <stop offset="0" stop-color="#9df6ff" stop-opacity=".92"/>
            <stop offset="48%" stop-color="#22c9e6" stop-opacity=".42"/>
            <stop offset="100%" stop-color="#0a3d57" stop-opacity=".05"/>
          </radialGradient>
          <linearGradient id="fh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bff8ff" stop-opacity=".85"/>
            <stop offset="1" stop-color="#2aa7c9" stop-opacity=".25"/>
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="108" rx="74" ry="92" fill="url(#fg)"/>
        <ellipse cx="100" cy="104" rx="60" ry="78" fill="none" stroke="url(#fh)" stroke-width="1.4"/>
        <path d="M100 18 C132 18 158 44 158 84 C158 128 132 196 100 214 C68 196 42 128 42 84 C42 44 68 18 100 18 Z"
              fill="none" stroke="rgba(157,246,255,.55)" stroke-width="1.2"/>
        <!-- eyes -->
        <ellipse cx="78" cy="96" rx="9" ry="5.5" fill="#d8fdff" opacity=".92"/>
        <ellipse cx="122" cy="96" rx="9" ry="5.5" fill="#d8fdff" opacity=".92"/>
        <rect x="66" y="132" width="68" height="2" rx="1" fill="rgba(216,253,255,.35)"/>
        <rect x="74" y="146" width="52" height="2" rx="1" fill="rgba(216,253,255,.25)"/>
        <circle cx="100" cy="108" r="86" fill="none" stroke="rgba(0,240,255,.18)" stroke-width=".8" stroke-dasharray="3 7"/>
      </svg>
      <div class="waveform" id="wave" aria-hidden="true"></div>
      <div class="face-caption">Scripted waveform · no microphone</div>
    </div>
  </section>

  <!-- ONBOARDING -->
  <section class="block" id="onboard">
    <div class="sec-head">
      <div><div class="kicker">01 · Onboarding</div><h3>Plug in. Answer one question. Watch the grid open.</h3></div>
      <div class="micro">3 minutes · no card · sample tenant</div>
    </div>
    <div class="steps">
      <div class="step"><div class="n">STEP 01</div><h5>Meet the face</h5><p>Speak or type. The assistant turns intent into scope, workers and an estimate before any spend.</p></div>
      <div class="step"><div class="n">STEP 02</div><h5>Name your territory</h5><p>A city, a district or two postcodes. No camera, no location permission, no contacts.</p></div>
      <div class="step"><div class="n">STEP 03</div><h5>Approve the mesh</h5><p>Five agents scan synthetic grid pressure and return sample opportunities to review.</p></div>
    </div>
    <div class="territory">
      <label for="terr">Your service area (synthetic)</label>
      <div class="chips" id="chips">
        <button class="chip on" data-city="Stockholm">Stockholm — BRF belt</button>
        <button class="chip" data-city="Ontario">Ontario — corridor</button>
        <button class="chip" data-city="NSW">NSW — metro</button>
        <button class="chip" data-city="Malmö">Malmö — harbour</button>
      </div>
      <input id="terr" type="text" placeholder="Or type a city / district…" autocomplete="off" />
      <button class="btn primary" id="revealBtn">Reveal</button>
      <div class="hint">Front-end simulation only. Nothing is sent, stored or saved. Skip is always available — the next screen is sample data.</div>
    </div>
  </section>

  <!-- TERRITORY -->
  <section class="block" id="territory">
    <div class="sec-head">
      <div><div class="kicker">02 · Territory reveal</div><h3 id="terrTitle">Stockholm · synthetic district</h3></div>
      <div class="micro">Radar sweep · stylised · not real geography</div>
    </div>
    <div class="map-shell">
      <canvas id="gridmap" width="1200" height="400"></canvas>
      <div class="map-overlay"></div>
      <div class="map-badge">SCAN · <span id="mapTerr">STOCKHOLM</span></div>
      <div class="map-legend">
        <span><i class="lg" style="background:#00f0ff"></i> EV-charger pressure</span>
        <span><i class="lg" style="background:#ffb800"></i> Transformer age</span>
        <span><i class="lg" style="background:#00ff94"></i> BRF / commercial demand</span>
      </div>
    </div>
    <div class="reveal-cards">
      <div class="card ev-card sel" data-ev="1">
        <h4>EV-charger retrofit · BRF Solgläntan</h4>
        <div class="sub">12-bay underground garage · 3-phase upgrade implied</div>
        <div class="ev-row"><span>Est. value</span><b>SEK 184,000</b></div>
        <div class="ev-row"><span>Margin</span><b style="color:#00ff94">31%</b></div>
        <div class="ev-row"><span>Grid pressure</span><b style="color:#ffb800">High</b></div>
      </div>
      <div class="card ev-card" data-ev="2">
        <h4>Transformer cluster · Kista corridor</h4>
        <div class="sub">Aging cluster · commercial load growth · survey first</div>
        <div class="ev-row"><span>Est. value</span><b>SEK 420,000</b></div>
        <div class="ev-row"><span>Margin</span><b style="color:#00ff94">24%</b></div>
        <div class="ev-row"><span>Grid pressure</span><b style="color:#ff6b6b">Critical</b></div>
      </div>
    </div>
  </section>

  <!-- COMMAND CENTER -->
  <section class="block" id="command">
    <div class="sec-head">
      <div><div class="kicker">03 · Command center</div><h3>Five agents. One grid. Live sample telemetry.</h3></div>
      <div class="micro">All counters are scripted sample values</div>
    </div>
    <div class="grid g3" style="margin-bottom:16px">
      <div class="card"><div class="sub">AI compute burn (today)</div><div class="metric am">$1.42</div><div class="sub">sample · not billed</div></div>
      <div class="card"><div class="sub">Revenue booked (today)</div><div class="metric em">$18,400</div><div class="sub">sample · not real</div></div>
      <div class="card"><div class="sub">Verified jobs completed</div><div class="metric cy">7</div><div class="sub">sample · no fabricated wins</div></div>
    </div>
    <div class="graph-shell"><canvas id="nodegraph" width="1200" height="360"></canvas></div>
    <div class="ticker" aria-hidden="true"><span id="tickerText"></span></div>
  </section>

  <!-- LEVELS + TIER -->
  <section class="block" id="levels">
    <div class="sec-head">
      <div><div class="kicker">04 · Ascension &amp; energy</div><h3>From residential cash flow to an autonomous hiring engine.</h3></div>
      <div class="seg" id="tier" role="group" aria-label="Speed tier (visual only)">
        <button class="on" data-tier="calm">Calm</button>
        <button data-tier="hyper">Hyper</button>
        <button data-tier="turbo">Turbo</button>
      </div>
    </div>
    <div class="level-body">
      <div>
        <div class="seg" id="levelsSeg" role="group" aria-label="Level switcher">
          <button class="on" data-level="1">Residential</button>
          <button data-level="2">Commercial &amp; BRF</button>
          <button data-level="3">Hiring engine</button>
        </div>
        <div class="card" style="margin-top:14px">
          <h4 id="lvlTitle">Level 1 · Residential service</h4>
          <p class="sub" id="lvlBody">Instant cash flow: AI receptionist books jobs, review loops run, and the database is reactivated with zero ad spend.</p>
          <div class="micro" style="margin-top:14px">Goal meter · sample trajectory</div>
          <div class="meter"><i id="goalMeter"></i></div>
          <div class="ev-row" style="margin-top:8px"><span id="lvlMetricLabel">Monthly revenue velocity</span><b id="lvlMetric">SEK 610,000</b></div>
        </div>
      </div>
      <div>
        <div class="card" style="height:100%">
          <div class="kicker" style="color:var(--amber)">Daily autonomous update</div>
          <div class="feed" id="digest" style="margin-top:10px;min-height:auto"></div>
          <div class="hint" style="margin-top:12px">Speed tier is opt-in. Calm is the default; Turbo is never auto-selected. This demo shows no pricing or boost controls.</div>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <b>ANVIL OS</b> — speculative product narrative and front-end simulation.
    This page is a non-functional LARP: no backend, no accounts, no connectors, no SMS, no calls,
    no microphone, recording or transcripts, no geolocation, camera or contacts, and no persistence.
    Every number, district and job is synthetic sample data. It exists to show the interface direction,
    not to imply live capability.
  </footer>
</div>

`;

export default function Home() {
  useEffect(() => {

(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- waveform ---------- */
  var wave = document.getElementById("wave");
  for (var i=0;i<26;i++){
    var b=document.createElement("i");
    b.style.animationDelay=(i*0.045)+"s";
    b.style.animationDuration=(0.9+((i*7)%10)/14)+"s";
    wave.appendChild(b);
  }

  /* ---------- smooth scroll ---------- */
  document.querySelectorAll("[data-scroll]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var el=document.querySelector(btn.getAttribute("data-scroll"));
      if(el) el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
    });
  });

  /* ---------- territory chips / reveal ---------- */
  var mapTerr=document.getElementById("mapTerr");
  var terrTitle=document.getElementById("terrTitle");
  var input=document.getElementById("terr");
  var currentCity="Stockholm";
  function setCity(c){
    currentCity=c||"Stockholm";
    mapTerr.textContent=currentCity.toUpperCase().slice(0,22);
    terrTitle.textContent=currentCity+" · synthetic district";
    document.getElementById("mapTerr").animate && 0;
  }
  document.querySelectorAll("#chips .chip").forEach(function(ch){
    ch.addEventListener("click",function(){
      document.querySelectorAll("#chips .chip").forEach(function(x){x.classList.remove("on")});
      ch.classList.add("on");
      setCity(ch.getAttribute("data-city"));
    });
  });
  document.getElementById("revealBtn").addEventListener("click",function(){
    var v=input.value.trim();
    if(v){ setCity(v); }
    document.getElementById("territory").scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
  });
  input.addEventListener("keydown",function(e){ if(e.key==="Enter") document.getElementById("revealBtn").click(); });

  /* ---------- EV cards ---------- */
  document.querySelectorAll(".ev-card").forEach(function(c){
    c.addEventListener("click",function(){
      document.querySelectorAll(".ev-card").forEach(function(x){x.classList.remove("sel")});
      c.classList.add("sel");
    });
  });

  /* ---------- grid map ---------- */
  var cv=document.getElementById("gridmap"), ctx=cv.getContext("2d");
  var W=cv.width,H=cv.height;
  var nodes=[];
  for(var n=0;n<46;n++){
    nodes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.2,
      k:Math.random()<0.34?"ev":Math.random()<0.5?"brf":"tr"});
  }
  var sweep=0;
  function color(k){ return k==="ev"?"#00f0ff":k==="brf"?"#00ff94":"#ffb800"; }
  function drawMap(t){
    ctx.clearRect(0,0,W,H);
    // grid
    ctx.strokeStyle="rgba(0,240,255,.055)"; ctx.lineWidth=1;
    for(var x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(var y=0;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    // radar
    var cx=W*0.62, cy=H*0.5, R=Math.max(W,H);
    sweep = reduce ? 0.6 : (sweep + 0.006) % (Math.PI*2);
    var grad=ctx.createRadialGradient(cx,cy,0,cx,cy,R*0.5);
    grad.addColorStop(0,"rgba(0,240,255,.11)");
    grad.addColorStop(1,"rgba(0,240,255,0)");
    ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(cx,cy,R*0.5,0,Math.PI*2); ctx.fill();
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(sweep);
    var sg=ctx.createLinearGradient(0,0,R*0.5,0);
    sg.addColorStop(0,"rgba(0,240,255,.30)"); sg.addColorStop(1,"rgba(0,240,255,0)");
    ctx.fillStyle=sg; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,R*0.5,-0.28,0.28); ctx.closePath(); ctx.fill();
    ctx.restore();
    // flows
    for(var i=0;i<nodes.length;i++){
      for(var j=i+1;j<nodes.length;j++){
        var a=nodes[i],b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<150){
          ctx.strokeStyle="rgba(0,240,255,"+(0.13*(1-d/150))+")"; ctx.lineWidth=1;
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
    }
    // nodes
    nodes.forEach(function(nd){
      var pulse=reduce?1:(0.72+0.28*Math.sin(t/700+nd.x));
      ctx.beginPath(); ctx.arc(nd.x,nd.y,nd.r*2.6,0,Math.PI*2);
      ctx.fillStyle=color(nd.k); ctx.globalAlpha=0.14*pulse; ctx.fill(); ctx.globalAlpha=1;
      ctx.beginPath(); ctx.arc(nd.x,nd.y,nd.r,0,Math.PI*2); ctx.fillStyle=color(nd.k); ctx.fill();
    });
  }

  /* ---------- node graph ---------- */
  var g=document.getElementById("nodegraph"), gx=g.getContext("2d");
  var GW=g.width, GH=g.height;
  var agents=[
    {id:"GROK-GRID",x:GW*0.5,y:GH*0.18,c:"#00f0ff",d:"Demand & BRF discovery"},
    {id:"GROK-NERVE",x:GW*0.16,y:GH*0.52,c:"#00ff94",d:"24/7 voice reception"},
    {id:"GROK-SUPPLY",x:GW*0.84,y:GH*0.52,c:"#ffb800",d:"Material margin engine"},
    {id:"GROK-MEDIA",x:GW*0.34,y:GH*0.84,c:"#7b8cff",d:"Content & review loops"},
    {id:"GROK-TALENT",x:GW*0.66,y:GH*0.84,c:"#ff6bd6",d:"Autonomous hiring"}
  ];
  var edges=[[0,1],[0,2],[1,2],[1,3],[2,4],[0,3],[0,4],[3,4]];
  var flowT=0;
  function drawGraph(t){
    gx.clearRect(0,0,GW,GH);
    gx.strokeStyle="rgba(0,240,255,.05)"; gx.lineWidth=1;
    for(var x=0;x<GW;x+=60){gx.beginPath();gx.moveTo(x,0);gx.lineTo(x,GH);gx.stroke();}
    for(var y=0;y<GH;y+=60){gx.beginPath();gx.moveTo(0,y);gx.lineTo(GW,y);gx.stroke();}
    // edges + packets
    edges.forEach(function(e,ei){
      var a=agents[e[0]],b=agents[e[1]];
      gx.strokeStyle="rgba(0,240,255,.22)"; gx.lineWidth=1.3;
      gx.beginPath(); gx.moveTo(a.x,a.y); gx.lineTo(b.x,b.y); gx.stroke();
      var p=reduce?0.5:((t/2200 + ei*0.13)%1);
      var px=a.x+(b.x-a.x)*p, py=a.y+(b.y-a.y)*p;
      gx.beginPath(); gx.arc(px,py,3.4,0,Math.PI*2); gx.fillStyle="#eaffff"; gx.fill();
      gx.beginPath(); gx.arc(px,py,7,0,Math.PI*2); gx.fillStyle=a.c; gx.globalAlpha=.18; gx.fill(); gx.globalAlpha=1;
    });
    agents.forEach(function(ag,i){
      var pulse=reduce?1:(0.85+0.15*Math.sin(t/600+i));
      gx.beginPath(); gx.arc(ag.x,ag.y,26*pulse,0,Math.PI*2); gx.fillStyle=ag.c; gx.globalAlpha=.10; gx.fill(); gx.globalAlpha=1;
      gx.beginPath(); gx.arc(ag.x,ag.y,9,0,Math.PI*2); gx.fillStyle=ag.c; gx.fill();
      gx.fillStyle="#dff6ff"; gx.font="bold 13px ui-monospace,monospace"; gx.textAlign="center";
      gx.fillText(ag.id,ag.x,ag.y-20);
      gx.fillStyle="#6c8496"; gx.font="10px ui-monospace,monospace";
      gx.fillText(ag.d,ag.x,ag.y+34);
    });
  }

  /* ---------- ticker ---------- */
  var items=[
    "00:00 UTC · grid scan complete · 5 agents nominal",
    "06:00 UTC · 4 EV jobs reactivated (sample)",
    "08:20 UTC · BRF site booked · SEK 420k (sample)",
    "11:05 UTC · 2 master electricians screened (sample)",
    "14:40 UTC · copper margin optimised +4.2% (sample)",
    "18:00 UTC · daily digest written · 7 verified wins (sample)"
  ];
  document.getElementById("tickerText").textContent = items.join("     ·     ") + "     ·     ";

  /* ---------- level switcher ---------- */
  var lvls={
    1:{t:"Level 1 · Residential service",b:"Instant cash flow: AI receptionist books jobs, review loops run, and the database is reactivated with zero ad spend.",l:"Monthly revenue velocity",m:"SEK 610,000",pct:38},
    2:{t:"Level 2 · Commercial & BRF infrastructure",b:"Predictive grid-upgrade outbound booking straight to calendar: transformer clusters, BRF retrofits and EV bays.",l:"Pipeline value",m:"SEK 4.2M",pct:63},
    3:{t:"Level 3 · Autonomous hiring engine",b:"A self-running recruiting pipeline that breaks the labour ceiling: SEO jobs pages, XML feeds, screening and offers.",l:"Open roles filled / mo",m:"6 master electricians",pct:82}
  };
  function setLevel(n){
    var d=lvls[n];
    document.getElementById("lvlTitle").textContent=d.t;
    document.getElementById("lvlBody").textContent=d.b;
    document.getElementById("lvlMetricLabel").textContent=d.l;
    document.getElementById("lvlMetric").textContent=d.m;
    document.getElementById("goalMeter").style.width=d.pct+"%";
  }
  document.querySelectorAll("#levelsSeg button").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll("#levelsSeg button").forEach(function(x){x.classList.remove("on")});
      b.classList.add("on");
      setLevel(parseInt(b.getAttribute("data-level"),10));
    });
  });
  setLevel(1);

  /* ---------- digest ---------- */
  var digest=[
    '<span class="t">06:00 UTC</span> · 4 EV jobs reactivated <span class="g">(sample)</span>',
    '<span class="t">06:00 UTC</span> · BRF site booked · <span class="g">SEK 420k</span> <span class="g">(sample)</span>',
    '<span class="t">06:00 UTC</span> · 2 master electricians screened <span class="g">(sample)</span>',
    '<span class="t">06:00 UTC</span> · copper margin optimised <span class="a">+4.2%</span> <span class="g">(sample)</span>'
  ];
  document.getElementById("digest").innerHTML = digest.join("<br>");

  /* ---------- tier (visual only) ---------- */
  document.querySelectorAll("#tier button").forEach(function(b){
    b.addEventListener("click",function(){
      document.querySelectorAll("#tier button").forEach(function(x){x.classList.remove("on")});
      b.classList.add("on");
    });
  });

  /* ---------- animation loop ---------- */
  var start=performance.now();
  function loop(t){
    drawMap(t||0);
    drawGraph(t||0);
    if(!reduce) requestAnimationFrame(loop);
  }
  if(reduce){ drawMap(0); drawGraph(0); }
  else requestAnimationFrame(loop);

  /* ---------- keep canvas crisp on resize ---------- */
  function fit(){
    [cv,g].forEach(function(c){
      var r=c.getBoundingClientRect();
      c.width=Math.max(600,Math.floor(r.width));
      c.height=c.id==="gridmap"?400:360;
    });
    if(reduce){ drawMap(0); drawGraph(0); }
  }
  window.addEventListener("resize",fit);
  fit();
})();

  }, []);

  return <div dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
