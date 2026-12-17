---
name: meshield-ui-ux
description: UI/UX method and modern-CSS toolbox for ME Shield pages (team portal first, then client portal and the website). Use whenever Migoo asks for a new page, a redesign, a layout, a form, a table, a card, a dashboard, "make it nicer / more professional / easier", or any front-end CSS work in the portals or the site. Built from design-references 24 to 28 (CSS tricks, UI/UX cheat sheet, layout types, UI rules, web design skills map).
---

# ME Shield UI/UX (plain HTML + CSS + JS, no build step)

Pictures: `design-references/24` to `28` (see `INDEX.md`). They are guides, not screens: take the idea, never the text or look.
The three portals and the site have no React, no Tailwind and no build step. Everything below is plain CSS that every current browser runs.

## 1. Before building (2 minutes, from picture 26)
1. **Who uses this page and what hurts today?** One sentence ("the staff member who answers a lead has to open three pages").
2. **The flow in 3 to 6 steps** (what they see first, what they click, what happens). For a big page draw it as a strip of steps (the "user journey" strip); show it with the mockup rule in `CLAUDE.md`.
3. **Pick the layout** (picture 27):
   | Job | Layout |
   |---|---|
   | Long lists and tables (CRM, Submissions, Invoices) | F-shape: filters on top or left, table or list, fixed header |
   | Dashboards, boards, stats | Card or block grid (`repeat(auto-fit, minmax(...))`) |
   | Detail of one client or file (Client 360) | Two-column: facts on one side, activity on the other |
   | Editors (Video Studio, Content Studio, Flyers) | Fixed tool rail + one main stage + one inspector |
   | Public pages, results, a thank-you | Z-shape: headline, key proof, one clear button |
   | Photo or video led pages (blog, studio gallery) | Featured image + cards, or masonry |
   Never hide the main navigation behind an icon on desktop. On a phone it may collapse.
4. **Rough first (low fidelity), then colour (high fidelity).** Test the rough layout with the real labels in English and Haitian Creole (Creole words are longer).

## 2. The rules checklist (picture 28 + 26): run it when done
- One clear **focal point** per screen; size, colour and contrast make the hierarchy. The primary button is the only filled gold or navy button in its area.
- **Negative space**: group with space before lines or boxes. One spacing scale (`--sp-1` to `--sp-6`) and one radius scale (`--r-sm/md/lg`), never invented pixel values.
- **Colour 60-30-10**: 60% calm surface, 30% secondary (navy), 10% accent (gold). Status colours (green, amber, red) only mean status.
- **Do not make people think**: labels say what happens ("Save lead", not "Submit"); the next step is visible; empty states say what to do next.
- **Be predictable**: same component looks and acts the same on every page (buttons, badges, tables, dialogs). Reuse before inventing.
- **Feedback for every action** (saved, failed, loading) in words, near the control, with `role="status"` or `role="alert"`; never colour alone.
- **Progressive disclosure**: the common 80% visible, the rest behind "More" or a tab.
- **Inclusive**: text 4.5:1 in light and dark, tap targets about 44px, visible keyboard focus, alt text, labels on every field, nothing that needs hover only.

## 3. The CSS toolbox (picture 24), ready for the portals
Details and snippets: `css-toolbox.md` in this folder. The team portal loads them from `portal-polish.css` (after `portal-glass.css`). Short list:
- **Tokens**: spacing, radius, shadow and type scales as custom properties on `:root`; dark theme by re-defining them, not by repeating rules.
- **Fluid type**: `clamp(min, preferred, max)` for page titles and big numbers; `rem` for text; `text-wrap: balance` on headings, `pretty` on paragraphs.
- **Grid first**: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` for card grids; `gap` instead of margins; Flexbox for one row of controls.
- **Container queries** for components that live in different widths (a KPI card in a sidebar and in a full row): `container-type: inline-size` on the wrapper, `@container (min-width: 32rem)`.
- **Scroll snap** for horizontal tab rows, chip rows and card carousels on a phone.
- **Sticky** headers and table headers with a soft blur, `scroll-padding-top` so anchors do not hide under them.
- **`aspect-ratio`** and `object-fit: cover` for photos and thumbnails so nothing jumps while loading.
- **`:is()` / `:where()` / `:has()`**: short selectors; `:where()` for zero-specificity defaults so page CSS still wins; `:has()` to style a row or a field from its child (checked, invalid).
- **Forms**: `accent-color`, `:user-invalid` (shows an error only after the person touched the field), `field-sizing: content` for growing textareas, `:focus-visible` rings.
- **Line clamp** for long names and notes in cards and table cells (`-webkit-line-clamp` with `line-clamp`), with the full text in `title` or a detail view.
- **Layered shadows** (a tight one plus a soft wide one) for elevation; never a heavy black shadow.
- **View transitions** (`@view-transition { navigation: auto }`) for a soft fade between pages, only without reduced motion.
- **Motion**: transitions 120 to 220 ms on transform and opacity only; always honour `prefers-reduced-motion`.
- Glass (`backdrop-filter`) only on controls and headers. Never on tables or long text.
- Do **not** use: gradient text, neumorphism, neon glows on data pages, emoji or glyph icons (draw SVG), coloured side borders.

## 4. Responsive and accessibility (pictures 25 and 26)
- Mobile first: write the phone layout, then widen with `min-width` queries or container queries.
- Test 390px wide, light and dark, keyboard only, Haitian Creole text, 200% zoom.
- Team portal light mode = no `data-theme` attribute (only dark sets it): write theme rules as `:not([data-theme="dark"])` and test light by removing the attribute, not by setting `light`.
- Test every widget with sample data (mock the API), not empty: text written when data arrives is where unreadable light-on-cream bugs hide. No hard-coded light text in inline styles; use a class with light and dark rules. Safety net: `portal-contrast-guard.js` (team portal only).
- Semantic HTML first (`header`, `nav`, `main`, `section`, `button`, `label`); ARIA only to fill gaps. Forms: label for every input, error text linked with `aria-describedby`.
- Check all three sides of the skills map (picture 25): looks right, built right, works for everyone (responsive, accessible, fast, secure).

## 5. Finish
Run `web-design-guidelines`, then the Impeccable detector by hand (see `CLAUDE.md`), fix what is real, say plainly what is left. Keep the Portal Guide and the search index current.
