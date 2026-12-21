# 03 Visual Engine Spec — ANVIL OS City Renderer + HUD

Issue: ANV-37  
Role: Swarm Gamma / Designer  
Date: 2026-12-20  
Status: implementation spec, independent visual research

## 0. Research Ledger

Requested: `/deepswarm` with 16 workers via authorized OpenRouter.

Actual run notes:
- Paperclip connection search reports OpenRouter installed and usable for this agent: connection `2c1a9755-0079-4518-bdfc-e32839ac95e4`, provider `openrouter`, status `connected`.
- No OpenRouter key, provider URL, or documented run-scoped completion endpoint was injected into the shell environment. Direct probes for obvious Paperclip AI proxy routes returned 404.
- The local sub-agent runner capped parallel workers at 6; 10 of 16 requested worker spawns failed with `agent thread limit reached`, and the 6 accepted workers did not return before the heartbeat wait windows expired.
- Therefore: do not treat the worker run as a completed 16-worker OpenRouter benchmark. The stack below is based on primary-source verification plus independently checked public sources. Where attribution or benchmark claims are not independently reproducible, they are labeled.

Primary sources checked:
- deck.gl WebGPU and layer support: https://deck.gl/next/docs/developer-guide/webgpu and https://deck.gl/next/docs/whats-new
- MapLibre GL JS globe, 3D terrain/buildings, custom 3D layers: https://maplibre.org/projects/gl-js/ and https://maplibre.org/maplibre-gl-js/docs/examples/add-3d-tiles-3d-objects-and-models-using-threejs/
- CesiumJS and 3D Tiles: https://cesium.com/platform/cesiumjs and https://cesium.com/why-cesium/3d-tiles/
- Three.js WebGPURenderer: https://threejs.org/manual/pages/webgpurenderer
- Cosmograph/cosmos.gl: https://cosmograph.app/docs-app/ and https://www.npmjs.com/package/@cosmograph/cosmos
- Sigma.js: https://www.sigmajs.org/concepts/rendering/
- uPlot: https://github.com/leeoniya/uPlot/blob/master/README.md
- Apache ECharts: https://echarts.apache.org/en/ and https://echarts.apache.org/en/feature.html
- React Flow: https://reactflow.dev/api-reference/react-flow
- Motion for React: https://motion.dev/docs/react-transitions
- God’s Eye View / Bilawal Sidhu reference: https://github.com/bilawalsidhu/gods-eye-view, https://github.com/bilawalsidhu/bilawalsidhu, https://www.youtube.com/watch?v=GRJaKcXZS94
- Frame budget references: https://web.dev/articles/rail and https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame.

## 1. Stack Decision

### Default renderer

Use:
- React + Vite + Tailwind for app shell and HUD.
- MapLibre GL JS for the city map camera, dark vector style, globe/terrain where needed, and fill-extrusion buildings.
- deck.gl v9.4 overlay for all tactical data layers: `TileLayer`, `MVTLayer`, `GeoJsonLayer`, `ArcLayer`, `TripsLayer`, `ScatterplotLayer`, `ColumnLayer`, `TextLayer`, `ScreenGridLayer`, and `Tile3DLayer` where 3D tiles are available.
- Three.js `WebGPURenderer` for non-map canvas effects: ignition orb, bloom, radar shockwaves, scanline/noise compositor, packet particles. It can fall back to WebGL2.
- `@cosmograph/cosmos` or Cosmograph React package for the live 5-agent GPU DAG when node counts exceed React Flow comfort. Use React Flow only for a small editable/debug DAG.
- uPlot for the telemetry rail. Use Apache ECharts only for slower analytical panels where progressive rendering and accessibility matter more than minimum frame cost.
- Motion for React for HUD mount/unmount, numeric tickers, panel reveals, and input feedback; GSAP is optional only if timeline choreography becomes complex.

Why:
- deck.gl v9.4 has WebGPU support across the official layer catalog, including `ArcLayer`, `TripsLayer`, and `Tile3DLayer`, but WebGPU remains experimental. Production default should be WebGL2, with a WebGPU feature flag.
- MapLibre is the best open default for city tiles, 3D buildings, and custom layers without locking the prototype to a metered photorealistic provider.
- CesiumJS is the photorealistic/planetary reference path, not the default city cockpit path. Use it when Google Photorealistic 3D Tiles or massive 3D Tiles are explicitly required.
- God’s Eye View is the closest open-source “Palantir-in-a-browser” reference: browser spatial intelligence, CesiumJS, Google Photorealistic 3D Tiles, live aircraft/vessels/satellites/fires/earthquakes/public cameras. Its maintainer profile says Bilawal Sidhu “Mapped the world at Google,” and the launch video bio says he spent six years at Google on spatial computing/3D maps. Mark this as creator-authored attribution, not independent Google employment verification.

## 2. ANVIL Visual Identity

Base world:
- `--obsidian: #05070A`
- `--panel-black: #070B0D`
- `--grid-iron: #162024`
- `--grid-faint: rgba(105, 255, 218, 0.10)`
- `--text-primary: #D8FFF4`
- `--text-dim: #6E8F8A`
- `--danger-red: #FF3B3B`

Operational layers:
- Verified buyers / past customers: `--emerald: #00FF94`
- Aging BRFs / overload / infrastructure buildout: `--grid-amber: #FFB800`
- Electrician talent / hiring vectors: `--electric-cyan: #00F0FF`
- Compute burn / money booked: `--plasma-white: #E9FFF9`
- Disabled/fallback layer: `#445158`

Typography:
- Primary telemetry: `Berkeley Mono, "SFMono-Regular", "IBM Plex Mono", "Roboto Mono", monospace`
- Condensed labels: `"Rajdhani", "DIN Condensed", "Arial Narrow", sans-serif`
- Numeric tabular: `font-variant-numeric: tabular-nums;`
- Letter spacing: `0`, no negative tracking.

Shape language:
- Border radius: `0px` for cockpit frames, controls, telemetry rails, and layer toggles.
- Cards: none for primary sections. Use framed panels, rails, corner ticks, and hairline separators.
- Borders: `1px solid rgba(0, 255, 148, 0.18)`, active edge shader glow via pseudo-element.
- Background texture: scanline + blue-noise overlay at 3-5% opacity, never large gradients or blobs.

## 3. Scene Timeline

### 00:00 — Voice-First Ignition

Viewport:
- Full-screen `#05070A`, no landing copy.
- Center: audio waveform orb in Three.js, radius `min(18vw, 140px)`, vertex displacement from analyser bins.
- Shader stack: radial energy core, CRT scanlines, chromatic aberration at the outer 8% of the viewport.

Audio sync:
- Use Web Audio `AnalyserNode`, `fftSize = 1024`.
- Smooth amplitude: `amp = mix(prevAmp, rms(bins), 0.18)`.
- Orb displacement: `pos += normal * (0.035 + amp * 0.22 + bandEnergy(i) * 0.08)`.
- TTS line: “ANVIL OS online. State your territory.”

Motion:
- Boot fade: 420ms, `cubic-bezier(0.16, 1, 0.3, 1)`.
- Orb ignition: 760ms, spring `stiffness: 210`, `damping: 26`, `mass: 0.8`.
- Scanline drift: `uv.y += time * 0.025`.

### 00:05 — Radial City Expansion

Input accepted:
- Geocode city/company.
- Camera transitions from black globe/void into city:
  - MapLibre: `easeTo({ center, zoom: 13.2, pitch: 63, bearing: -18, duration: 2200 })`.
  - Cesium mode: `flyTo` with `duration: 2.4`, high altitude to oblique city view.

Materialization order:
1. Base roads and water: opacity `0 -> 1`, 380ms.
2. Building extrusions: height scale `0 -> realHeight`, 1200ms, stagger by distance from target.
3. Power lines/substations: cyan-white wire pass, then steady emerald/amber/cyan semantic colors.
4. Shockwave radar ring: one expanding signed-distance ring projected in screen/map coordinates.

Radar ring shader:
```glsl
float d = distance(world.xy, origin.xy);
float ring = smoothstep(radius + width, radius, d) * smoothstep(radius - width, radius, d);
float decay = exp(-d * 0.0009) * (1.0 - age);
vec3 color = mix(vec3(0.0, 1.0, 0.58), vec3(0.0, 0.94, 1.0), sin(d * 0.018 + time) * 0.5 + 0.5);
fragColor = vec4(color, ring * decay);
```

### 00:12 — Multi-Layer Target Lock

Layer taxonomy:
- Emerald targets: `ScatterplotLayer` with halo texture, verified buyer score, CRM/customer provenance.
- Amber grid stress: `ScreenGridLayer` or `HexagonLayer`, transformer overload, BRF age, permits/buildouts.
- Cyan talent vectors: `ArcLayer` from apprentice/master node to jobsite/company; contact overlay on hover.

Target lock animation:
- Lock reticle: 4 corner brackets, 0 radius, `stroke-dasharray` reveal over 180ms.
- Pulse cadence: `frequencyHz = 0.6 + normalizedValue * 2.4`.
- Arc particle speed: `speed = 0.25 + log10(throughput + 1) * 0.18`.
- Alpha: `0.18 + confidence * 0.62`.

Picking:
- Map and deck layers share a single hover bus.
- Hover labels are screen-space DOM, not map labels, capped to 80 visible labels.
- At zoom `< 11`, collapse points into grid cells; at zoom `>= 13`, expand contacts and building-level overlays.

### 00:20 — Swarm Acceleration / “Rust Goes Brrr”

HUD overlay:
- Left rail: live 5-agent DAG.
- Right rail: telemetry stream.
- Bottom rail: booked-value ticker, route/copper/SOP/email counters.
- Center stays map-dominant; HUD never covers target lock.

Agents:
- `GROK-GRID`: grid stress, substations, BRFs.
- `GROK-NERVE`: account graph, buyer intent.
- `GROK-SUPPLY`: copper, parts, vendor margins.
- `GROK-MEDIA`: outbound sequences, ads, creative.
- `GROK-TALENT`: electricians, apprenticeships, hiring routes.

DAG rendering:
- For exactly 5 agents, React Flow can render custom nodes and Bezier edges.
- For dense packet animation/history, use cosmos.gl: GPU force layout and rendering, packet particles in a custom overlay buffer.
- Packet path: cubic Bezier `P(t) = (1-t)^3P0 + 3(1-t)^2tP1 + 3(1-t)t^2P2 + t^3P3`.
- Packet tail: 12 samples, exponential alpha `a = exp(-i * 0.33)`.
- Fire color: cyan core, emerald edge, amber spark only on grid/economic events.

Ticker:
- Start: `$1.42 Compute Burn`
- End simulation: `$18,400 Booked`
- Easing: `booked(t) = 18400 * (1 - exp(-5.7 * t))`, where `t` is normalized over 11s.
- Burn: `burn += (tokens * modelRate + gpuMs * gpuRate)`; display with 2 decimal places.

## 4. Components

`AnvilApp`
- Owns boot state, selected territory, renderer mode, layer toggles, and telemetry store.

`IgnitionOrbCanvas`
- Three.js/WebGPU if available; WebGL2 fallback.
- Props: `audioLevel`, `isListening`, `ttsState`.

`CityViewport`
- MapLibre primary renderer.
- Hosts deck.gl overlay.
- Emits camera, hover, selected entity.

`CesiumPhotorealMode`
- Optional renderer adapter for 3D Tiles/Google Photorealistic 3D Tiles.
- Disabled unless token/terms are configured.

`LayerOrchestrator`
- Maps semantic layer specs to deck.gl layers.
- Handles LOD, aggregation, color, picking, and animated transitions.

`RadarSweepLayer`
- Custom deck.gl layer or Three overlay.
- Uniforms: `origin`, `radius`, `width`, `age`, `time`, `palette`.

`SwarmDag`
- React Flow for small DAG; cosmos.gl adapter for high-frequency packet mode.

`TelemetryRail`
- uPlot mini-series for p95 frame time, compute burn, booked value, and event counts.
- Text stream virtualized to 120 rows max.

`CommandTicker`
- Tabular numeric display.
- Values update in `requestAnimationFrame`, but simulation uses delta time, not frame count.

`ContactOverlay`
- Screen-space detail view for selected target.
- No rounded cards; black glass frame, corner ticks, compact fields.

## 5. Data Model

```ts
type SemanticLayer = "buyer" | "grid" | "talent" | "supply" | "media";

type CityEntity = {
  id: string;
  layer: SemanticLayer;
  position: [number, number, number?];
  score: number;
  confidence: number;
  label: string;
  provenance: string[];
  valueUsd?: number;
  ampLoad?: number;
  contact?: {
    name: string;
    role: string;
    phone?: string;
    email?: string;
  };
};

type TelemetryEvent = {
  ts: number;
  agent: "GROK-GRID" | "GROK-NERVE" | "GROK-SUPPLY" | "GROK-MEDIA" | "GROK-TALENT";
  kind: "email" | "margin" | "route" | "sop" | "lead" | "grid";
  message: string;
  deltaUsd?: number;
  computeUsd?: number;
};
```

Prototype data sources:
- Buildings/roads: MapLibre style + OSM/vector tiles; optional MapTiler/OpenMapTiles.
- Power/substations: OSM tags via a prepared extract, not live Overpass in the hot path.
- Buyers/customers: local seeded JSON with provenance fields.
- BRFs/transformers/buildouts: seeded demo layer unless authoritative municipal/utility data is supplied.
- Talent: seeded electricians/apprenticeship nodes, with synthetic contacts clearly marked in demo mode.

## 6. Performance Contract

Frame targets:
- 60fps locked target: p95 frame time `<= 16.7ms`; app budget `<= 10ms` CPU work, leaving browser/render overhead.
- 120fps aspirational target: p95 frame time `<= 8.3ms`; app budget `<= 5ms`.
- p99 may spike during city tile loads, but no interaction should exceed 100ms blocking time.

Reproducible workload:
- Hardware A target: Apple M2/M3 laptop, Chrome stable, 1440p viewport.
- Hardware B fallback: Intel integrated GPU laptop, Chrome/Edge stable, 1080p viewport.
- Scene: 1 city, 7,500 buildings, 25,000 buyer/talent/grid points, 1,200 arcs, 5 DAG nodes, 200 animated packet particles, telemetry at 10Hz, map pitched 60 degrees.
- Measurement: Chrome Performance trace for 60s after city materialization. Record p50/p95/p99 frame time, long tasks, JS heap, GPU memory where available, dropped-frame percentage.

Measured benchmark evidence:
- uPlot official benchmark reports an interactive 166,650-point chart created in 25-34ms class timings and 3,600-point 60fps streaming at about 10% CPU / 12.3MB RAM on AMD Ryzen 7 PRO 5850U, 32GB RAM, Chrome 113, 4K scaled to 1440p. Treat this as historical official-project benchmark, not ANVIL-measured.
- ECharts official claim: progressive rendering and stream loading can render 10 million data points in realtime. Treat this as vendor/project capability claim until measured against ANVIL telemetry.
- Cosmograph/cosmos.gl claims GPU force layout/rendering for hundreds of thousands to million-node graph scale. Treat as project claim; measure ANVIL’s tiny 5-agent DAG separately because the bottleneck will be DOM/HUD composition, not graph physics.
- deck.gl v9.4 WebGPU support is documented for many layers, but docs state WebGPU remains experimental and not yet production recommended. Default WebGL2.

Fallback ladder:
1. Full: WebGPU/Three effects + deck.gl WebGPU flag + all particles.
2. Production: WebGL2 MapLibre/deck.gl + Three WebGL2 + reduced bloom.
3. Warm: disable arc particles, render arcs as static lines, aggregate points.
4. Cool: 2D pitch 0-35 degrees, no building extrusion animation, 30fps telemetry.
5. Minimal: static map, SVG/Canvas HUD, no shader compositor.

## 7. Engineering Rules

- Keep all hot render loops outside React state. React updates at semantic event cadence, not per-frame.
- Use binary attributes for deck.gl layers where possible.
- Pre-tile or pre-extract city infrastructure; do not hit Overpass or remote APIs inside camera movement.
- Avoid per-point DOM. DOM labels are capped, pooled, and screen-space.
- Use `requestAnimationFrame` timestamps for simulation delta; do not assume 60Hz.
- Render scanlines/noise as a single compositor pass.
- Use Tailwind for static layout tokens, not per-frame animation classes.
- Gate photorealistic providers behind explicit token and terms configuration.

## 8. Build Prompt for Frontend Code Generation

Build a single-page React + Vite + Tailwind prototype named ANVIL OS. First screen is the actual interactive cockpit, not a landing page. Use full-screen `#05070A` with a Three.js audio-reactive ignition orb and scanline shader. The TTS caption says “ANVIL OS online. State your territory.” Provide a command input for a city/company.

After submit, transition into a dark MapLibre city viewport with deck.gl overlays. Use seeded local data if live data is unavailable: buildings/roads, emerald buyer nodes, amber grid stress cells, cyan talent nodes, and arcs between them. Animate a radar shockwave from the selected city center, then materialize buildings, substations, power lines, and semantic targets in distance-staggered order. Use exact colors `#00FF94`, `#FFB800`, `#00F0FF`, and background `#05070A`.

Add a tactical HUD with zero border radius: left 5-agent DAG (`GROK-GRID`, `GROK-NERVE`, `GROK-SUPPLY`, `GROK-MEDIA`, `GROK-TALENT`), right telemetry rail, bottom ticker. Animate packet pulses along cubic Bezier edges. Stream events: emails dispatched, copper margins recalculated, routes optimized, SOPs compiled. Animate ticker from `$1.42 Compute Burn` toward `$18,400 Booked` using `booked(t)=18400*(1-exp(-5.7*t))`.

Use MapLibre + deck.gl as the default renderer. Include a renderer adapter interface so CesiumJS photorealistic mode can be added later, but do not ship dead placeholder UI. Use Three.js WebGPURenderer when available with WebGL2 fallback. Use uPlot for telemetry sparklines. Keep React out of per-frame loops. Measure frame times in a tiny HUD readout with p50/p95/p99. Implement a fallback mode that reduces particles and aggregation density if p95 exceeds 16.7ms for 3 consecutive seconds.

No generic SaaS cards. No rounded pastel buttons. No marketing hero. No decorative gradient blobs. Use monospace telemetry, hard tactical grid lines, corner brackets, scanlines, bloom only on data energy, and dense operational controls.
