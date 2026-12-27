# Code guide — Aviation Lab

This file explains the code file by file and the rules it was built on. Station files are commented in Arabic; identifiers stay short and English.

## 1. How the single file is built

`Aviation-Lab.html` is not hand-written. `build.mjs` reads `src/template.html`, puts the contents of `src/core.js` then `src/viz.js` at `/*__CORE__*/`, and every file in `src/stations/` (ordered by number) at `/*__STATIONS__*/`. Before writing, it syntax-checks the whole station bundle with `new Function`, so one broken station fails the build instead of shipping a broken page.

Order matters: `core.js` defines `LAB`, the language layer and routing; `viz.js` adds the drawing library; then each station registers itself with `LAB.define` at load time.

## 2. `src/template.html`

- `<html lang="ar" dir="rtl">`; `core.js` flips language and direction at runtime.
- All styles live in one `<style>` block: no external fonts, no libraries. Colours are CSS variables and spacing uses logical properties (`inset-inline-start`, `margin-inline-start`) so RTL and LTR share one stylesheet.
- A single `<div id="app">` is replaced wholesale on each route.
- Two merge markers: `/*__CORE__*/` and `/*__STATIONS__*/`.

## 3. `src/core.js` — language, routing, station shell

- **Language**: `LAB.lang` comes from `?lang=`, then `localStorage`, then the saved default. `LAB.t(ar, en)` returns the active string, `LAB.pick({ar,en})` selects from an object, `LAB.rich` turns `` `code` `` into `<code>`.
- **Numbers**: `LAB.fmt(v, d)` adds thousands separators and renders `NaN` as `—`; `LAB.dec(step)` picks decimals from the step size.
- **Constants**: `LAB.C` (gravity, gas constant, ISA, units).
- **Categories**: `LAB.CATS` — ten categories, each with a colour.
- **Routing**: `#/` for the index, `#/s/N` for a station, `?station=N` for screenshots. `render()` rebuilds the page.
- **Index**: text search across both titles, category chips, cards grouped by category.
- **Station page**: `buildStation(st)` builds the DOM — variables, numbers, drawing area, idea, physics, simplification, takeaway, sources, previous/next. Any input change calls `paint()`, which runs `st.compute(p)` and draws either `st.draw(host,p,out)` or `out.chart` through `LAB.drawChart`.
- **Self-test**: `?selftest=1` walks all hundred stations in both languages, builds each page in a hidden container, and records runtime errors, SVG node counts, metric counts and any `NaN`/`undefined`/`Infinity` in the text, then writes the JSON into `<pre id="selftest">`.

## 4. `src/viz.js` — the drawing library

- `LAB.svg(host, w, h)` returns an `<svg>` plus primitives: `line`, `rect`, `circle`, `path`, `poly`, `text`, `arrow`. Everything is drawn in a fixed `viewBox`, so drawings scale to the panel width.
- `LAB.plot(host, spec)` — general XY plot: auto ranges, grid, axes, series, markers, horizontal/vertical lines, coloured bands, legend.
- `LAB.bars`, `LAB.rose` (compass rose), `LAB.gauge` (needle dial).
- `LAB.airfoil` — a NACA section from the thickness and camber equations, rotated to the angle of attack, with lift and drag arrows.
- `LAB.geo(w,h,bbox)` — a simple equirectangular projection for maps.
- `LAB.pfd` — a simplified primary flight display: artificial horizon, pitch ladder, speed/altitude/heading tapes, FMA.
- Station-building shorthands: `LAB.T(ar,en)` for text pairs, `LAB.m(ar,en,v,unit,d,tone)` for a metric, `LAB.pv(...)` for a slider, `LAB.sel(...)` for a select, `LAB.ax(...)` for an axis.
- `LAB.isa(hFt)` — the standard atmosphere: `T`, `p`, `ρ` and the speed of sound from the ISA equations.

## 5. `src/stations/station-NN-*.js` — a station

Each station file is one object registered with `LAB.define`:

```js
LAB.define({
  num: 12, cat: 'perf',
  title: LAB.T('…', 'Climb and descent: excess power'),
  sub:   LAB.T('…', 'rate from excess power, angle from excess thrust'),
  idea:  LAB.T('…', '…'),          // what the station shows
  fact:  LAB.T('…', '…'),          // the physics
  formula: 'ROC = (P_avail − D·V) / W',
  params: [LAB.pv('m','…','Mass','kg',700,1400,10,900), …],
  compute: function (p) { return { metrics: [LAB.m(...)], chart: {…} }; },
  draw: function (host, p, o) { /* optional custom drawing */ },
  takeaway: LAB.T('…', '…'),
  simplified: LAB.T('…', '…'),     // shown in the station and in SOURCES.md
  sources: [{ label: '…', url: '…' }]
});
```

**Station rules**

1. `compute(p)` is a pure function: numeric in, numeric out. No `Math.random`, no clock, no external state — so `verify.mjs` can run it headless.
2. Every displayed value is computed. A literal in `metrics` is allowed only for a declared physical constant.
3. At least two metrics, each `{label, value, unit, d, tone}`.
4. The drawing comes from `out.chart` (curve, bars, rose, gauge) or `st.draw` for custom visuals.
5. `simplified` is mandatory whenever the station uses an approximate model — which is most of them — in both languages.
6. `sources` must carry a real reference for every station.
7. Each file opens with a comment: station number and two Arabic lines about the idea.

## 6. Build and check tools

- `build.mjs` — merge, syntax check, report station count and any missing numbers.
- `verify.mjs` — loads stations in node with a stub `LAB`, runs `compute` at the default value and at every parameter's min/max and every select option, fails on `NaN`/`Infinity`, then compares hand-computed reference values (speed of sound, best L/D, stall speed, wind triangle, density altitude…).
- `gen-docs.mjs` — regenerates `docs/stations.md` and `SOURCES.md` from the station data, so the tables never go stale.
- `shot.sh` — a real screenshot: `sh shot.sh 18 ar`.

## 7. Adding a station

1. Create `src/stations/station-NN-name.js` with the schema above (unique number, category from `LAB.CATS`).
2. `node build.mjs` then `node verify.mjs` — both must pass.
3. `node gen-docs.mjs` to refresh the tables.
4. `sh shot.sh NN ar` and `sh shot.sh NN en`, then look at both images.
5. Open `?selftest=1` and confirm `fails` is zero.

## 8. File tree and sizes

| File | Lines | Role |
|---|---|---|
| `src/template.html` | 215 | shell, styles, two merge markers |
| `src/core.js` | 479 | language, routing, index, station page, self-test |
| `src/viz.js` | 544 | drawing library, helpers, ISA |
| `build.mjs` | 22 | builds the single file (with a syntax gate) |
| `verify.mjs` | 60 | runs every station headless at parameter extremes |
| `gen-docs.mjs` | 66 | generates docs/stations.md and SOURCES.md |
| `shot.sh` | 9 | headless screenshot helper |
| `README.md` | 110 | bilingual readme with the project image |
| `SOURCES.md` | 134 | per-station sources, simplifications, constants |
| `src/stations/station-01…100-*.js` | 3489 (100 files) | one station per file: data + compute + draw |

