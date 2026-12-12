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

## Notes on what to avoid
- Do not copy the neon glow level of 03 into data-heavy pages; it hurts readability and battery on phones.
- Do not use gradient KPI blocks (07, 08) as the default; use the calm cards of 06 and 01.
- Keep one chart colour family per page and label values; status colours stay reserved (see the `dataviz` skill and `references/palette.md`).
