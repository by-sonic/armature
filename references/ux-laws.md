# UX Laws
## Reference for layout and information architecture decisions

---

### Fitts's Law
**Essence:** The time to acquire a target is a function of the distance to and size of the target. Closer and larger = faster and safer to hit.

**Consequence for layout/IA:** Place the most-used actions nearest to the user's natural resting position (bottom of screen on mobile; near the cursor's likely position on desktop). Make primary CTAs large; make destructive actions small and separated. Never crowd a Delete button next to a Save button.

---

### Hick's Law
**Essence:** The time it takes to make a decision increases logarithmically with the number of choices presented.

**Consequence for layout/IA:** Reduce the number of visible options at any decision point. Collapse secondary navigation behind a hamburger or overflow menu when there are many items. Use progressive disclosure — show the 3–5 most common paths first, reveal more on demand. Don't mistake "more options visible" for "more power."

---

### Jakob's Law
**Essence:** Users spend most of their time on other sites/apps, so they expect your product to work the same way as the products they already know.

**Consequence for layout/IA:** Follow platform navigation conventions (bottom tab bar on iOS, hamburger/nav drawer on Android, sidebar on desktop). Put the logo top-left on web, search in the header, settings in a profile menu. Deviating from convention requires a compelling reason and a discoverability strategy.

---

### Miller's Law
**Essence:** The average person can hold about 7 (±2) items in working memory at once.

**Consequence for layout/IA:** Group and chunk content so no single list or menu exceeds 7–9 items. Break long forms into sections of 4–6 fields. Use progressive disclosure for deep navigation trees. Prefer categorized groups (chunked) over flat alphabetical lists for more than ~10 items.

---

### Gestalt: Law of Proximity
**Essence:** Objects that are near each other appear to form groups.

**Consequence for layout/IA:** Cluster controls that act on the same target (edit, share, delete buttons near the item they affect). Use whitespace to separate unrelated groups — lack of space implies relationship. Form field labels must be closer to their field than to the adjacent field's label (8px label-to-field vs 24px between field groups).

---

### Gestalt: Law of Common Region
**Essence:** Elements within a bounded region (card, panel, border) are perceived as grouped, even without proximity.

**Consequence for layout/IA:** Use cards or containers to scope related actions and content — a card groups a media item with its title, metadata, and action buttons. Avoid putting actions for one entity inside the visual container of another. Tabs scope their content; the region boundary communicates "this content belongs here."

---

### Tesler's Law (Conservation of Complexity)
**Essence:** Every application has an inherent amount of complexity that cannot be removed — it can only be shifted between the system and the user.

**Consequence for layout/IA:** When you simplify the UI (hide options, reduce steps), you must absorb that complexity into the system (smarter defaults, better algorithms, automatic decisions). Audit "simplified" flows: complexity not handled in the UI will surface as user confusion, support tickets, or errors. Don't simplify by hiding necessary information.

---

### Serial Position Effect
**Essence:** Users tend to best remember the first and last items in a list (primacy and recency effects). Middle items are least recalled.

**Consequence for layout/IA:** Place the most critical navigation destinations and actions at the beginning or end of lists/menus. In tab bars, use the first and last positions for the highest-traffic destinations. In long forms, put key questions at the start and a motivating summary at the end. Bury must-skip items (legal links) in the middle.

---

### Aesthetic-Usability Effect
**Essence:** Users perceive aesthetically pleasing designs as more usable — they are more tolerant of minor usability problems in beautiful interfaces.

**Consequence for layout/IA:** Investing in visual quality (alignment, whitespace, consistent spacing) raises the threshold at which users report friction. A well-structured, well-spaced layout earns more goodwill during rough patches (slow load, edge-case error). This is not license to deprioritize usability — it's a multiplier on it.

---

### Law of Uniform Connectedness
**Essence:** Elements that are visually connected (by lines, shared color fill, or enclosure) are perceived as more related than elements that are merely proximate.

**Consequence for layout/IA:** Use connecting lines in tree views and breadcrumbs to show hierarchy. Use filled/highlighted backgrounds to show selection state. Don't rely on proximity alone for relational grouping in data-dense layouts — add visual connectors or enclosures to make relationships unambiguous.

---

### Peak-End Rule
**Essence:** People judge an experience largely based on how they felt at its most intense point and at its end — not the average of every moment.

**Consequence for layout/IA:** Design the final screen of every flow (order confirmation, onboarding complete, upload finished) with care — it disproportionately shapes the user's memory of the whole interaction. If there is a painful step (e.g., address form in checkout), compensate immediately after with a reassuring, delightful moment.
