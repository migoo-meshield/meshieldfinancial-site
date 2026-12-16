# CSS toolbox for the ME Shield portals (plain CSS)

Every snippet works in current Chrome, Edge, Safari and Firefox unless a note says otherwise. Put shared rules in the shared stylesheet (`portal-polish.css` in the team portal), page rules in the page's own CSS file.

## Tokens (CSS variables)
```css
:root{
  --sp-1:.25rem; --sp-2:.5rem; --sp-3:.75rem; --sp-4:1rem; --sp-5:1.5rem; --sp-6:2.25rem;
  --r-sm:8px; --r-md:12px; --r-lg:18px; --r-pill:999px;
  --shadow-1:0 1px 2px rgb(16 32 56 / .08), 0 4px 12px rgb(16 32 56 / .06);
  --shadow-2:0 2px 4px rgb(16 32 56 / .08), 0 12px 32px rgb(16 32 56 / .12);
}
html[data-theme="dark"]{ --shadow-1:0 1px 2px rgb(0 0 0 / .4), 0 6px 18px rgb(0 0 0 / .35); }
```
Dark mode = redefine the variables, not copy the rules.

## Fluid type and balanced text
```css
h1{ font-size:clamp(1.6rem, 1.15rem + 1.8vw, 2.4rem); text-wrap:balance }
p, li{ text-wrap:pretty }
```

## Grid for cards, `gap`, centring
```css
.cards{ display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap:var(--sp-4) }
.centered{ display:grid; place-items:center }
```

## Container queries (a component that changes with its own width)
```css
.kpi-wrap{ container-type:inline-size }
@container (min-width:30rem){ .kpi{ grid-template-columns:auto 1fr auto } }
```
Do not put `container-type` on an element whose width depends on its content (inline-block, shrink-to-fit flex items).

## Scroll snap (tab rows, chips, carousels)
```css
.tabrow{ display:flex; gap:var(--sp-2); overflow-x:auto; scroll-snap-type:x proximity; scrollbar-width:none }
.tabrow > *{ scroll-snap-align:start; flex:none }
```

## Sticky header with soft blur
```css
.top{ position:sticky; top:0; z-index:50; backdrop-filter:blur(10px) saturate(1.2) }
html{ scroll-padding-top:5rem }
```

## Aspect ratio and object-fit
```css
.thumb{ aspect-ratio:16/9; object-fit:cover; width:100%; background:#ddd }
```

## Line clamp
```css
.clamp-2{ display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; line-clamp:2; overflow:hidden }
```
Always keep the full text reachable (`title`, a detail view).

## `:is()`, `:where()`, `:has()`
```css
:where(.btn, .link, .card){ border-radius:var(--r-md) }        /* zero specificity: any page rule wins */
:is(h1,h2,h3):focus-visible{ outline-offset:4px }
.check-row:has(input:checked){ background:rgb(201 168 76 / .14) }
.field:has(input:user-invalid) .hint{ color:#a8261c }
```

## Forms
```css
input, select, textarea, progress{ accent-color:#0B1D3A }
input:user-invalid, textarea:user-invalid{ border-color:#a8261c }   /* only after the person touched it */
textarea{ field-sizing:content; min-height:5rem }                    /* Chrome and Edge; others ignore it */
:focus-visible{ outline:3px solid var(--pg-ring, #0b4a8f); outline-offset:2px }
```

## Link underline that grows
```css
main a:not([class]){ text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:.2em; transition:text-decoration-thickness .15s }
main a:not([class]):hover{ text-decoration-thickness:2px }
```
Links keep a visible underline at rest (links must not rely on colour alone).

## Soft page change
```css
@media (prefers-reduced-motion:no-preference){ @view-transition{ navigation:auto } }
::view-transition-old(root), ::view-transition-new(root){ animation-duration:.16s }
```

## Motion
Animate `transform` and `opacity` only, 120 to 220 ms, `ease-out`. Wrap anything longer in `@media (prefers-reduced-motion:no-preference)`.

## Small utilities
```css
.sr-only{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
.no-scrollbar{ scrollbar-width:none } .no-scrollbar::-webkit-scrollbar{ display:none }
::selection{ background:#C9A84C; color:#0B1D3A }
```

## Z-index layers (keep one list)
`content 0` · `sticky header 50` · `dropdown / popover 100` · `floating helpers 200` · `dialog 1000` · `toast 1100`. Never `z-index: 99999`.

## Pointer events
`pointer-events:none` on decorative overlays so they never block clicks; never on anything focusable.
