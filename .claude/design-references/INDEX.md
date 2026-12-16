# Design reference catalog (added by Migoo on 2026-12-03)

Fourteen screenshots Migoo chose as references for design work on the **team portal**, the **client portal** and the **apps**.
They are inspiration, not templates: take the structure, spacing, hierarchy and feel; never copy the demo names, text or artwork
(the "Elysia" and "Nexora" labels in the pictures are placeholders), and keep ME Shield's own brand.

## How to use this catalog
1. When Migoo asks for design work (a new page, a redesign, a widget, a component, an app screen), open the pictures that match
   the job (table below) before designing, and say in one line which ones I used and what I took from them.
2. Translate the idea into the portals' real constraints: plain HTML/CSS/JS, no build step, no new dependency, light and dark theme,
   phone width, keyboard focus, labelled controls, Haitian Creole text (longer words), reduced motion. Run `web-design-guidelines` after.
3. Brand stays: client portal and site use navy `#0B1D3A` with gold `#C9A84C`; the team portal has its own theme in `portal-theme*.css`.
   Reference colours (neon, coral, mint, purple-orange) are used only as a mood or as chart/status accents, not as a new brand.
4. Contrast and legibility beat the picture: glow, glass and thin grey text in the references often fail contrast. Keep text readable
   (4.5:1) and keep a solid fallback where `backdrop-filter` is missing.

## Which picture for which job
| Job | Use |
|---|---|
| Dashboard home, widget cards, progress rings, streaks, schedule lists | 01, 05 |
| Token set, elevation, every component state | 12, 02 |
| Learning maps and review checklists (not styling) | 09, 10, 11 |
| Whole component library: buttons, inputs, tabs, chips, dropdown, date picker, toasts, badges, pagination, tables, empty states, tokens | 02 |
| Settings and quick-action switches, toggles with icons, sliders | 03, 04 |
| Premium "glass" surfaces, buttons and headers (accent, not everywhere) | 04, 03 |
| Mobile app screens, bottom navigation with a centre action, chat and voice | 05, 01 |
| CRM, pipeline, Today queue, KPI tiles with change chips, funnel, team performance | 06 |
| Dense admin pages: tables with status pills, activity feed, calendar, charts | 07, 08 |
| Video Studio: media browser, preview, timeline, trim handles, keyframes, mode tabs, audio meter, tools strip, options bar, docked panels, shortcuts | 13, 14, 15 |
| Client-facing portal home (calm, friendly, light) | 06, 01 (light cards), 04 |
| CSS techniques to use (tokens, fluid type, grid, container queries, scroll snap, sticky, line clamp, shadows, :is/:where, focus) | 24 |
| UI/UX method: process, vocabulary, accessibility, responsive, fidelity levels | 26, 25 |
| Page layout choice (two-column, split, F-shape, Z-shape, cards, masonry, magazine, fixed or hidden navigation) | 27 |
| UI rules checklist (negative space, hierarchy, 60-30-10 colour, grid, consistency, feedback) | 28, 26 |

## The pictures
### 01 `01-wellness-dashboard-kit.jpg` — productivity / wellness dashboard kit
Mixed light and dark cards on one board. Profile card with level, three stats and a side menu; big overall-progress ring (76%) with a
legend of four coloured dots; day schedule with round check states; energy line with a ring badge; streak bars that grow through the
week; task overview with Day/Week/Month segmented control and a ring; hex achievement badges; quote cards with soft illustrations;
bottom tab bar with a glowing centre button. Palette: deep navy cards, violet-to-orange gradient accents, soft shadows, large radii.
Borrow: ring + legend card, segmented control, round check rows, streak bars, achievement badges (for client milestones), centre-action tab bar.

### 02 `02-design-system-sheet.jpg` — design-system sheet
Dark teal/slate with a coral accent. Tokens strip (type scale H1/H2/body, icon set, spacing scale, border weights, corner radii, shadow depth),
then each component with its states: primary / secondary / disabled buttons, inputs (text, password with eye, search), toggle on/off,
tabs (active / inactive / disabled), chips (filter / action / disabled), dropdown open and closed, date picker, stepper/progress,
toast, tooltip, status badges, pagination, breadcrumbs, card, table row, empty state, and a button anatomy diagram (label, icon, hover,
disabled, loading). Borrow: the idea of ONE token set and every component shown in every state; use it to build or audit
`portal-theme.css` / `theme.css` components (focus ring, disabled, loading, empty state, toast).

### 03 `03-neon-glass-toggles.jpg` — control-centre toggles
Pill-shaped glass buttons with an icon disc on the left, a label, and a coloured glow along the bottom edge (blue Wi-Fi, red Location,
green Airplane, purple Do Not Disturb). Two have switches, two have sliders (brightness, sound). Borrow: pill rows with icon + label +
switch for settings lists; slider with a filled track; colour per category. Keep glow subtle; the state must also show as text or icon, not colour alone.

### 04 `04-liquid-glass-kit.jpg` — "liquid glass" UI kit
Light background, translucent pill buttons with refracted colour at the edges: primary (dark), secondary (pink-orange), icon button,
text field with search, select with check, switch, tabs list, pricing/plan card. Borrow: layered translucent surface, bright 1px inner
edge, soft tinted shadow, big radii, a dark primary button on a light page. Use sparingly (headers, floating bars, key buttons); body content stays on solid surfaces.

### 05 `05-ai-assistant-mobile.jpg` — AI assistant home (mobile)
Dark navy, blue-violet glow, glass cards on a grid: greeting with waveform, tool grid (summarize, translate, write...), smart shortcuts
list, centre chat panel with bubbles and a file card, quick reply chips, big voice orb ("Listening… tap to speak"), weather, insights
ring, schedule with duration, connected devices, trending list, bottom bar with a centre AI button. Borrow: card grid for a mobile home,
chat bubbles + quick-reply chips (Mikay assistant, client messages), voice orb idea, bottom bar with centre action.

### 06 `06-crm-dashboard-soft-light.jpg` — CRM dashboard, soft light (mint/teal)
Left sidebar with icons and a highlighted active item; search bar and profile on top; four KPI cards (icon tile, number, change chip
"+12%", "vs last month"); sales funnel; bar chart by stage; donut for lead sources with a legend and percentages; conversion line with
an area fill; upcoming tasks with round checkboxes and type pills (Call, Email, Meeting); recent deals table with company logo, value and
coloured stage pills; team performance with progress bars; customer activity feed. Closest match to the team portal's CRM, Today and Reports.
Borrow: KPI card anatomy with change chip, funnel, stage pills, task rows with type pills, activity feed, one calm colour family for charts.

### 07 `07-dark-admin-template.jpg` — dark admin template
Top menu bar, four solid-colour KPI tiles with sparklines (green, red, blue, orange), a big combo bar+line chart, activity feed with
coloured dots, messages and chat panels, calendar, pie chart, map, contacts table with sparkline column and action buttons, social count tiles.
Borrow only for density ideas (panel headers with small tools, feed and table layouts). Its heavy colour blocks are not the target look.

### 08 `08-light-admin-dark-sidebar.jpg` — light admin, dark sidebar
Dark sidebar with grouped menu, gradient KPI cards (green, blue, red, orange) with an icon disc, white content cards, line/area/bar
charts, tickets table with initial avatars, timeline "Updates" with green markers, donut distribution, invoices table with status pills
(Progress, Open, On hold). Borrow: initial avatars, timeline markers, status pills, light content on a dark rail.

### 09 `09-frontend-project-ideas.jpg`, 10 `10-frontend-projects-roadmap.jpg`, 11 `11-web-design-skill-tree.jpg` — frontend learning maps
Not visual targets. 09 and 10 list ten practice projects (portfolio, to-do, weather, e-commerce, dashboard, music player, landing page...) and, in 10, the
finish line "don't stop at it works: responsive, your design, accessible, deployed, GitHub, documented" and the progression static page, interactive app, API app,
dashboard, full application. 11 is a skill tree: design fundamentals, development skills, specialisations, tools, hosting, best practices.
Use them as review checklists (see `knowledge/claude-playbook.md` section 4), not as styling.

### 12 `12-design-system-foundations-orange.jpg` — design-system foundations (slate and orange)
Soft-dark slate surfaces with an orange accent. Sections: Foundations (four surface states: base, raised, inset, pressed; borders 1 to 8 px; radii 4 to full; an elevation stack 0 to 4;
spacing scale; icon weights and sizes), Controls (primary / secondary / tertiary buttons each in default, pressed-processing and disabled; text field default, focused, error with helper text;
checkboxes, radios, switches, slider with value bubble), Navigation (tabs, breadcrumbs, pagination, stepper), Data display (cards with progress, list items, badges, avatars with status dots,
tooltip, sortable table header), Feedback (modal, toast stack of success / info / warning, alert banner, circular and linear progress, skeleton rows and empty state).
Borrow: the full state matrix and the elevation and surface vocabulary for a portal token set; the toast stack, skeleton rows and empty state patterns. Same cautions as 02: keep contrast.

### 13 `13-tablet-video-editor-dark-ipad.jpg` — tablet video editor, dark, in an iPad frame (added 2026-12-12 for the Video Studio)
Three zones on a near-black canvas. Top bar: back, "Uploaded" cloud state, project name with a menu and "1080P · 25 FPS", then info, tools and share. Left: media browser with a
"Master / Sequence" breadcrumb, add, view, filter and search tools, a 3-column thumbnail grid (names under each, an "Offline" placeholder, a music tile with a waveform) and a footer
"Total 29, 13.7 GB". Right: the preview with a small "Selected: 4.2s" chip and a pill "Ken Burns: On | Start Position". Middle strip: frame counter "312 / 2067" with transport buttons and a
colour wheel. Bottom: a timeline with a ruler in timecode, lock / mute / eye toggles per track, a video track with a yellow selected clip with trim handles, effect bars (purple "Black & White",
"Dramatic Cool"), a green collection bar and blue music bars, a white playhead, and a bottom toolbar (undo, redo, delete, Reset All, then Cut / Color / Text / Audio / Music / Speed icons and Split, Detach Audio, Duplicate, Trim).
Borrow: the media / preview / timeline layout, the per-track lock-mute-hide toggles, the yellow selected-clip with handles, colour-coded bars by type (effect, picture, music), the context toolbar
that changes with the selection, the small floating chips on the preview. Keep it in the portal's own palette; the yellow is a selection accent only.

### 14 `14-tablet-video-editor-timeline-travel.jpg` — tablet video editor, dark, timeline with keyframes (added 2026-12-12 for the Video Studio)
Slate-black UI with the preview on the left and a media grid on the right. Top: back arrow, project name, menu (File, Edit, Trim, Clip, Mark, View), Cloud status. Preview header with timeline name,
"4k · 60 fps", and eyedropper, magic and colour buttons; under the preview a timecode "00:00:04:22" with skip, stop, play controls and "Fit to screen" / fullscreen. Right: a "Filters / Media" panel with
a filter button, sort and grid switches, thumbnails with duration badges and small icons (music note, bookmark, film), a "Markers" button and "47 items · 14,65 Gb" with "Select". Below the preview,
an "Actions with the clip" bar (Select Clip, Multicam, Volume, Animation, flip buttons, Delete). Timeline: seconds ruler with purple range marks, a purple "Batch color correction" bar with link icons,
video clips with keyframe lines and dots on them, a blue-selected clip with yellow handles, teal voice-over and sound-effect clips with waveforms, a stereo level meter on the right, a drag handle between preview and timeline,
and a bottom tab bar (Cut, Edit, Color, Sound) with a History menu and undo / redo.
Borrow: bottom mode tabs (Cut, Edit, Color, Sound) that swap the toolbar, the "Actions with the clip" bar, keyframe lines and dots on a clip, the level meter, colour-coded audio (voice-over vs effects), duration badges on media,
the resizable divider between preview and timeline, the History menu beside undo / redo. These suit the Video Studio's timeline, cut, effects and audio tools.

### 15 `15-photoshop-interface-guide.jpg` — Photoshop interface infographic (added 2026-12-12 for the Video Studio)
A labelled map of a professional editor's workspace, dark. The eight numbered zones: 1 Menu bar (File, Edit, Image, Layer, Type, Select, Filter, View, Window, Help); 2 Options bar (changes with the selected tool);
3 Document tabs (open files, click to switch); 4 Tools panel (a narrow vertical strip of tool icons with letter shortcuts, grouped: move, marquee, lasso, crop, eyedropper, brush, clone, eraser, gradient, pen, type, shape, hand and zoom);
5 Foreground / background colour swatches; 6 Panels dock on the right (Color / Swatches, Properties / Adjustments / Libraries, Layers / Channels / Paths: tabbed panels that can dock and move); 7 Canvas; 8 Status bar (zoom, document size).
Plus: the Layers panel (eye toggle, thumbnail, name, lock, blending mode, opacity), a Workspace menu ("Window > Workspace") to save layouts, a list of shortcuts (new, open, save, undo, step backward, duplicate, free transform, deselect, zoom, move canvas),
and a study roadmap (basics, image editing, advanced tools, design and projects, master level).
Borrow (structure only, never Adobe's name, logo or icons): the eight-zone layout; a slim tools strip with a letter shortcut shown on hover; an options bar that changes with the selected tool; document tabs; docked, tabbed, collapsible panels on the right
(Properties, Layers or Tracks, Effects, Audio); a status bar; saved workspaces ("Edit", "Audio", "Social") ; and a visible shortcuts list. The roadmap is a learning checklist, not styling.

### 16 `16-orange-navy-logistics-dashboard.jpg` — logistics dashboard, navy sidebar and orange accent (added 2026-12-13)
Navy sidebar with an orange pill on the active item and a small brand card at the bottom. Top: title with a friendly sentence, search, bell with a count, user chip. Row of four KPI cards (icon in an outlined circle, label, big number,
green "up arrow, % from last 7 days"), the last one with a date-range picker. Middle: a two-line chart with a legend and range dropdown, a map with a region list and percentages, a "Recent shipments" list (icon chip, id, status word in colour, place).
Bottom: an inventory table with orange progress bars per row, a big donut with the centre number ("96.4% On time") and a legend of percentages, a dark "Warehouse overview" card with a progress bar, and a footer strip of four value points.
Borrow: the KPI card anatomy with a change line, a recent-items list with coloured status words, the donut with centre number plus legend, bars inside table rows, one dark summary card among light ones. Not the huge orange; ME Shield stays navy and gold.

### 17 `17-light-glass-operations-dashboard.jpg` — operations dashboard, pale blue glass (added 2026-12-13)
A very light, frosted dashboard on a blue-white gradient. Glass sidebar with a soft active pill. Four KPI cards with a round icon above the label and a big number with a green change line. A table of warehouses with a stock bar and percent per row,
an area chart with a hover tooltip, two donuts with a centre total and a legend, a "Low-stock alerts" list with product thumbnails and a red "12 left" on the right, a five-step flow ("Suppliers, Production, Warehousing, Distribution, Customers") with arrows
and a green "Healthy" badge, a map with a region list, and a "Recent activity" feed (icon chip, sentence, "2 minutes ago").
Borrow: the alert list with the number on the right, the step flow with a health badge (fits a client journey: Lead, Documents, Filing, Review, Done), the recent-activity feed (already used on the portal dashboard), the tooltip on the chart. Keep text contrast 4.5:1; the faint grey labels here are too light.

### 18 `18-red-black-fitness-admin-dashboard.jpg` — membership admin dashboard, black sidebar and red (added 2026-12-13)
Black sidebar grouped with small headings (Member management, Staff management, Financial, Administration) and a red left mark on the active item. Content is in wide sections, each with an icon header and inline totals on the right
("Total 1225, Active 900, Inactive 200"). Charts: grouped bars, a three-circle proportion bubble chart (70 / 20 / 10), lines, a half-circle gauge ("75.5% Attended"), horizontal bars with the value at the end of each bar, a combo bar-and-line revenue chart.
Tables with colour pills (Trainer, Member, Upcoming, Completed) and a list "Incomplete profiles" with a tiny progress bar and an edit icon.
Borrow: sections that carry their own inline totals in the header, the half-circle gauge, horizontal bars with end values, status pills in a table, an "incomplete profiles" list with progress (fits "incomplete client files"). Avoid: red as the only signal and the dark-on-dark sidebar contrast.

### 19 `19-it-admin-dashboard-orange-teal.jpg` — IT admin dashboard, orange and deep teal (added 2026-12-13)
Light page with a grouped sidebar. Header with live badges ("Active users 248", red "Security alerts 3") and an environment switch (Production / Staging / Development). Four status cards each with a tiny sparkline or bar pulse (Uptime 99.9%, API Status Healthy, Open tickets 18, Background jobs Running).
Rounded bar chart with grey "capacity" behind each coloured bar and a time-range switch (1H, 1D, 1W, 1M); module uptime tiles with a green tick or a red dot; a dotted progress row ("MFA enabled users 89%"); a "Quick actions" grid of round dark buttons with labels;
peak-hours tiles with a coloured progress line and a low-medium-high-peak legend; an area chart with a tooltip; a stacked horizontal role bar; a heat map of errors; and a security list (47 failed logins, 12 alerts, 34 blocked) each with a mini sparkline.
Borrow: status cards with a mini sparkline, the time-range switch on a chart, the dotted progress row, the quick-actions grid of round buttons, the heat map for activity by hour (fits the system health page). Keep the sidebar simpler than this one.

### 20 `20-dark-indigo-project-dashboard.jpg` — project dashboard, dark indigo (added 2026-12-13)
Dark navy and violet gradient. Greeting with the date and a short quote. Four KPI cards with a coloured icon square, number, change arrow. A burndown line chart with an "ideal" dashed line and a tooltip chip; a ring "78% On track" with a status legend and avatar stack;
a release timeline (a line with milestone dots and labels); a "Recent activity" feed with avatars and times; an "Active tasks" table with tabs (All, In progress, Review, Completed), priority and status badges; a kanban board with four columns, counts and small cards.
Borrow: the tabs above a table, priority and status badges, the milestone timeline (fits a tax season or a filing timeline), the kanban cards (the Tax season board already uses columns), the ring with a legend. Keep gradients out of the page background for readability.

### 21 `21-dark-purple-widget-desktop.jpg` — dark widget desktop, violet (added 2026-12-13)
A personal "desktop" of glass widgets on a mountain wallpaper, with an icon-only left rail and a dock at the bottom. Greeting with a big clock. Calendar month with a round selected day, "Today's schedule" with a coloured mark and times, weather,
a task list with tabs (All, Today, Upcoming, Completed) and stars, a focus timer ring with a play button, deadlines with priority chips, quick notes, a music player with a waveform, and a weekly habit grid of round ticks.
Borrow: the schedule rows (time, title, small subtitle), the task list with tabs and a star, the habit-grid pattern for weekly check-ins, the focus ring. Mostly for the Today tab and the floating helpers; do not copy the weather or the wallpaper.

### 22 `22-dark-glass-focus-widgets.jpg` — dark glass widgets, blue and orange glow (added 2026-12-13)
A phone-style column of dark glass cards with a thin icon rail. A greeting card with a smooth line chart, a weather card, a "Productivity 78%" card with a ring, a focus timer, a task list with round ticks and status words on the right,
a "Current mood" card with a wave, a weekly bar chart with one highlighted bar and a tooltip, a "Shortcuts" card (six rounded tiles with icon and name), upcoming events with a date block and a coloured dot, and a "System status" ring with three bars.
Borrow: the shortcut tiles (icon in a soft square, name under it; applied to Frequently used tools), date blocks in an events list, the highlighted bar with a tooltip, a ring plus three small bars for a status card. Skip the orange glow and the mood card.

### 23 `23-ai-hologram-assistant-blue.jpg` — AI hologram assistant on a glowing base (added 2026-12-13)
A full-length translucent blue hologram of a person in a formal tailcoat suit stands on a round light base in a dark room, with soft vertical light beams and scan lines. A floating glass panel to the left reads "System online" with a small list, a radar dial and a bar chart.
Borrow (mood only): the idea of an assistant that has a visible "presence" and a small status panel beside it ("System online", a few live numbers) for Mikay, the portal's assistant; the glow ring or base as a "listening / speaking" state; translucent layers with a thin light edge.
Do not use: a realistic human face or a real-looking person as Mikay (it can look like a real individual or mislead clients about who they talk to); the neon glow on data pages; text that is a language other than the portal's (the picture says "K.I. Hologramm"). Keep contrast 4.5:1 for every word on the status panel, and keep it optional and quiet (reduced motion).

### 24 `24-css-tricks-25.jpg` — "25 CSS tricks" cheat sheet (added 2026-12-16)
A colourful infographic with 25 small cards, each a title, a mini picture and a few lines of CSS: 1 Flexbox centre, 2 Grid layout (`repeat(3, 1fr)` and `gap`), 3 CSS variables (`:root{--primary...}`), 4 `clamp()` for fluid text, 5 `aspect-ratio`, 6 Glassmorphism (`backdrop-filter: blur(12px)`), 7 Gradient text, 8 Hover underline that grows (`::after` with `scaleX`), 9 Neumorphism, 10 Dark-mode toggle with variables, 11 `:is()`, 12 `:where()` (zero specificity), 13 Container queries, 14 Scroll snap, 15 Sticky header with blur, 16 Blend modes, 17 `object-fit`, 18 `clip-path` shapes, 19 `@keyframes`, 20 `margin: auto` centring, 21 `filter` effects, 22 `z-index` layers, 23 `pointer-events`, 24 Line clamp (truncate text), 25 layered `box-shadow`. Bottom: bonus tips (rem and em, Flexbox over floats, low specificity, variables for themes, mobile first) and shortcuts (hide scrollbar, smooth scroll, `::selection`).
Borrow (as real CSS in `portal-polish.css` and the `meshield-ui-ux` skill): 1-5, 11-15, 17, 19-25 and the bonus tips. Use sparingly: 6 (glass only on controls), 8 (links), 16, 18. Do NOT use: 7 gradient text and 9 neumorphism (contrast and the "no gradient text" rule), and never copy the infographic's brand or colours.

### 25 `25-web-design-skills-tree.jpg` — web design skills tree (added 2026-12-16)
A dark mind map "Web Design" with three branches. Design fundamentals: colour theory (schemes, contrast, psychology of colours), typography (font pairing, hierarchy, readability), layout and composition (grid systems, spacing, balance). Development skills: HTML (semantic, forms and inputs, media), CSS (selectors and properties, flexbox, grid), JavaScript (DOM, events, interactivity). Design specialisations: UI/UX (user research, wireframing, prototyping), responsive design (media queries, mobile first, cross-browser), branding (logo, brand guidelines, visual identity). Bottom: tools (Figma, Sketch, Webflow, Bootstrap, Sass, Tailwind), platforms (GitHub, Netlify, Vercel, Firebase) and best practices (performance, SEO, accessibility, security).
Borrow: the checklist idea only. Before saying a page is finished, check all three branches: looks right (colour, type, layout), built right (semantic HTML, flex or grid, events), works for everyone (responsive, accessible, fast, secure). The company name and phone number in the picture are an advert: ignore them.

### 26 `26-ui-ux-cheat-sheet.jpg` — UI/UX design complete cheat sheet (added 2026-12-16)
A dark chalkboard-style sheet with many boxes. UI (looks: colours, typography, icons, buttons, layout, images, spacing, animations) versus UX (works: research, user flow, wireframes, prototyping, testing, information architecture, accessibility). The 10-step process: research, personas, user journey, information architecture, wireframes, prototype, testing, improve, UI design, handoff. UX key concepts (research, flow, wireframes, prototypes, usability testing, pain points, accessibility). UI key elements (colour, typography, icons, spacing, visual hierarchy, contrast, alignment, grid). Design levels (low fidelity, high fidelity, prototype) with "test, improve, repeat". Responsive design (mobile, tablet, laptop, desktop). Accessibility tips (readable font sizes, good colour contrast, buttons easy to tap, alt text, design for everyone). An example user journey for a coffee-shop app and quick reminders (empathy over assumptions, keep it simple, test with real users).
Borrow: the process as a short checklist for a new page (who uses it and what hurts today, the flow in steps, a rough layout, then colours), the UI vocabulary (hierarchy, contrast, alignment, spacing), the accessibility list, and the user-journey strip as the way to draw a blueprint. Do not copy the salary figures (unverified) or the decorative style.

### 27 `27-web-layout-types.jpg` — types of web design layout (added 2026-12-16)
Twelve wireframe thumbnails with names: two-column, split screen, asymmetrical, F-shape (reading pattern for text-heavy pages), Z-shape (zig-zag: logo, top right, diagonal, call to action), card or block, featured image or video, masonry, magazine, fixed navigation, hidden navigation (menu behind an icon), interactive layout (arrows and scroll).
Borrow: pick the layout for the job. Tables and lists (CRM, Submissions): F-shape with a fixed header and left filters. Dashboards and the Tax season board: card or block grid. A client-facing result page or the public site hero: Z-shape with one clear button. Editors (Video Studio, Content Studio): fixed rails with a main stage (fixed navigation). Detail pages (Client 360): two-column. Never hide the main navigation behind an icon on desktop in the team portal; on a phone it may collapse.

### 28 `28-ui-rules-icons.jpg` — "Rules for UI design" icon grid (added 2026-12-16)
A black and white grid of about forty small icons, each with a short rule. The picture has typos and some unreadable captions (it looks AI-made), so only the rules that are readable and sound are kept: embrace negative space; simplicity through meaningful reduction; create great user experiences through empathy; strive for intuitive processes; a comprehensive design system; use the golden ratio and the rule of thirds; organise to help discoverability; intuitive flow; use size, colour and contrast for a clear hierarchy; do not make users think; contextual hints and tips; 60-30-10 colour; progressive disclosure; be predictable and consistent; utilise grid systems; good design is inclusive; create a clear focal point; ensure consistent elements; set guidelines for micro-interactions; personalisation. Gamification and "social integration" are in the picture but are not a fit for client files.
Borrow: use as a final review checklist (see `meshield-ui-ux`). Do not copy the picture's text (typos).

## Notes on what to avoid
- Do not copy the neon glow level of 03 into data-heavy pages; it hurts readability and battery on phones.
- Pictures 16 to 22 (added 2026-12-13) are for dashboards: pick one idea at a time, keep ME Shield's navy and gold, and never copy their brand names, numbers or text.
- Do not use gradient KPI blocks (07, 08) as the default; use the calm cards of 06 and 01.
- Keep one chart colour family per page and label values; status colours stay reserved (see the `dataviz` skill and `references/palette.md`).
