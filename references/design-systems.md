# Design Systems — Structural Patterns
## Distilled from Material 3, Apple HIG, and Microsoft Fluent 2
## Structure only — no colors, no tokens

---

## Navigation Patterns

### Bottom Navigation Bar
**Sources:** Material 3 Navigation Bar; Apple HIG Tab Bar; Fluent 2 bottom nav (mobile)

A persistent row of 3–5 destinations anchored to the bottom of the screen. Each destination is a top-level section of the app; tapping always returns to the section root.

**Material 3 specifics:** Use for compact window widths (<600dp, phone portrait) and optionally medium widths (600–839dp). Minimum 3 destinations, maximum 5. Do not pair with a nav drawer.

**Apple HIG specifics:** Maximum 5 tabs on iPhone. Tabs persist across navigation within their section. iPadOS 18 introduces a convertible model where the same tab bar can transform into a sidebar.

**When to use:**
- Mobile-first apps with 3–5 top-level destinations
- Destinations are peers — no hierarchy between them
- Users switch between sections frequently mid-task

**When NOT to use:**
- Fewer than 3 top-level destinations (use a simpler structure)
- More than 5 destinations (use a navigation drawer/sidebar instead)
- Content that benefits from maximum vertical space (media players, maps)

---

### Navigation Rail
**Sources:** Material 3 Navigation Rail

A vertical column of destination icons (with optional labels) pinned to the left edge of the screen. Functionally equivalent to a bottom nav bar but oriented vertically for wider screens.

**Material 3 specifics:** Intended for medium window widths (600–839dp — tablet portrait, foldable). Transforms from a bottom nav bar as the window expands. Typically 80dp wide. Supports 3–7 destinations.

**When to use:**
- Tablet or foldable layouts in portrait orientation
- Same 3–7 top-level destinations as the compact bottom nav bar, just on a wider canvas
- The app already uses a bottom nav bar on phone — use rail as the medium-breakpoint adaptation

**When NOT to use:**
- Compact (phone) layouts — use bottom nav bar
- Expanded (desktop) layouts — use navigation drawer or persistent sidebar

---

### Navigation Drawer / Sidebar
**Sources:** Material 3 Navigation Drawer; Apple HIG Sidebar; Fluent 2 Nav

A panel on the left edge containing the full destination list. Can be persistent (always visible) or modal (slides in as an overlay).

**Material 3 specifics:** Standard (persistent) drawer for expanded window widths ≥1200dp. Modal drawer for any width when showing secondary navigation or when space is constrained. Use for 5+ primary destinations or multi-level navigation hierarchies. Do not combine with a bottom nav bar.

**Apple HIG specifics:** Sidebar is the preferred primary navigation pattern on iPad (preferred over tab bar for its capacity). Supports grouping, nested items, and user customization. The iPadOS 18 convertible tab bar/sidebar lets users switch between presentations.

**Fluent 2 specifics:** Nav component defaults to 260px wide inline drawer. At ≤640px viewport it switches to an overlay drawer automatically. Supports one level of nesting; deeper hierarchies should use Tree component.

**When to use:**
- 5 or more top-level destinations
- Navigation has hierarchy (sections with sub-items)
- Desktop or large-tablet layouts where persistent visibility is affordable
- Apps where users need to scan and jump between many sections (productivity tools, admin panels)

**When NOT to use:**
- Mobile apps with ≤5 flat destinations — use bottom nav bar
- When persistent rail already serves the breakpoint — don't stack two nav components

---

### Tabs (Content Tabs)
**Sources:** Material 3 Tabs; Apple HIG; Fluent 2

Horizontal tabs across the top of a content area (not the screen). Used to switch between views of the SAME content type or related subsets — not between top-level app sections.

**Distinction from navigation patterns:** Bottom nav bar / sidebar navigate between sections. Tabs filter or sub-divide content within one section (e.g., All / Active / Archived; Overview / Details / History).

**When to use:**
- 2–5 peer views of the same content area
- The user benefits from quick horizontal switching without leaving the current context
- Views share a meaningful grouping (same data type, same task, related perspectives)

**When NOT to use:**
- As primary app navigation (that is a tab bar / nav bar)
- More than 5–6 tab options — overflow tabs are confusing; use a dropdown or segmented control instead
- When the user rarely switches between views (default to the most common view, hide others)

---

## Content Hierarchy and Density

### Three-Level Hierarchy (standard)
Most apps benefit from a consistent three-level structure:
1. **App shell / navigation** — persistent; identifies where you are (tab bar, nav rail, sidebar, app bar/top bar)
2. **Content list / index** — the browsable inventory of items in the current section
3. **Detail / action view** — the individual item or task screen

Maintain this hierarchy consistently. Collapsing levels 2 and 3 into one screen is acceptable only when lists are short and details are minimal.

### Content Density
**Compact density:** Single-line list items, tight padding. Use for expert users with large datasets (admin tables, file managers). Requires stable target sizes — don't shrink touch targets below accessibility minimums.

**Default density:** Two-line list items, standard padding. Appropriate for the majority of consumer apps.

**Comfortable density:** Cards with generous padding, large imagery. Use for browsing/discovery flows where visual quality drives engagement (e-commerce, media).

Density should be consistent within a screen. Mixing dense tables with comfortable cards in the same view creates visual tension.

---

## App Bar / Top Bar

A persistent header anchored to the top of the screen, hosting: current-screen title, primary navigation controls (Back / close / hamburger), and screen-level actions (search, overflow menu).

**Material 3 specifics:** Four sizes — Small (56dp), Medium (112dp), Large (152dp), Center-Aligned. Larger variants collapse to small on scroll.

**Apple HIG specifics:** Navigation Bar (compact, title + leading/trailing buttons). Large title variant (expands on scroll). Used for navigation hierarchy screens.

**Structural rules:**
- Do not place more than 2–3 action icons in the top bar. Overflow to a menu (⋮ / …).
- The title should reflect the current screen, not the app name (except the home/root screen).
- Back navigation belongs in the top bar (leading position), not floating over content.

---

## Overlays: Dialogs, Sheets, and Drawers

### Modal Dialog
Use for actions requiring explicit confirmation before proceeding — destructive operations, permission requests, critical errors. Should be short: title + 1–2 sentences + 2 action buttons maximum. Do not use for multi-step flows or content display.

### Bottom Sheet
Use for secondary actions, contextual options, or supplemental content that doesn't warrant a full navigation change. Modal bottom sheets block the background; persistent (non-modal) bottom sheets coexist with the main content. Keep to ≤5–6 options; beyond that, navigate to a dedicated screen.

### Side Sheet / Drawer (Overlay)
Use on tablet/desktop for contextual detail panels (editing properties, showing a map, displaying related info) without covering the full canvas. Does not replace the primary navigation drawer.

---

## Empty and Loading States

Every list, feed, or data view needs three states designed explicitly:

1. **Loading:** Skeleton screens (preferred) or spinner — communicate that content is coming, preserve layout shape.
2. **Empty:** Explain why it's empty and provide a clear first action ("No tasks yet — create one").
3. **Error:** Explain what went wrong and provide a recovery action (retry, go back, contact support).

These are structural requirements, not edge-case afterthoughts.
