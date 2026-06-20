# Nielsen's 10 Usability Heuristics
## Reference for UX structure decisions

---

### 1. Visibility of System Status
**Essence:** The system always keeps users informed about what is going on, through appropriate feedback within reasonable time.

**Apply when designing a screen:** Every action must produce visible feedback — loading states, progress indicators, selected states, confirmation messages. Never leave the user guessing whether a tap/click registered.

---

### 2. Match Between System and the Real World
**Essence:** The system speaks the user's language — words, phrases, and concepts familiar to the user, rather than system-oriented jargon. Information appears in natural, logical order.

**Apply when designing a screen:** Label actions with verbs users already use ("Save," "Send," not "Persist," "Transmit"). Order form fields in the sequence a human would naturally think through the task (name → contact → address, not database column order).

---

### 3. User Control and Freedom
**Essence:** Users often choose functions by mistake and need a clearly marked "emergency exit" — undo, redo, cancel — without having to go through extended dialogue.

**Apply when designing a screen:** Destructive or irreversible actions (delete, submit payment, send message) need a confirmation step or an undo affordance. Wizards need a Back button on every step. Modal dialogs need an obvious Close/Cancel.

---

### 4. Consistency and Standards
**Essence:** Users should not have to wonder whether different words, situations, or actions mean the same thing. Follow platform conventions.

**Apply when designing a screen:** Reuse the same component for the same semantic role across all screens (e.g., always the same button style for primary CTAs). Navigation placement must not shift between screens. Icon meanings must be consistent throughout the product.

---

### 5. Error Prevention
**Essence:** Even better than good error messages is a careful design that prevents a problem from occurring in the first place — eliminate error-prone conditions or check for them and present users with a confirmation before they commit.

**Apply when designing a screen:** Disable submit buttons until required fields are valid. Use constraints on inputs (date pickers instead of free text, dropdowns for known sets). Warn before permanent actions. Show inline validation on blur, not only on submit.

---

### 6. Recognition Rather Than Recall
**Essence:** Minimize the user's memory load by making objects, actions, and options visible. The user should not have to remember information from one part of an interface to another.

**Apply when designing a screen:** Surface relevant context inline — show the item name in the delete confirmation, show the current value when editing a setting, show search terms in results headers. Use labels on icons rather than relying on memory of icon meanings.

---

### 7. Flexibility and Efficiency of Use
**Essence:** Accelerators — unseen by the novice user — may often speed up the interaction for the expert. Allow users to tailor frequent actions.

**Apply when designing a screen:** Design the primary flow for novices (step-by-step, labeled controls), then layer on shortcuts: bulk selection, keyboard shortcuts, saved filters, quick-action menus for power users. Don't hide novice paths to serve experts.

---

### 8. Aesthetic and Minimalist Design
**Essence:** Dialogues should not contain irrelevant or rarely needed information. Every extra unit of information competes with relevant information and diminishes its relative visibility.

**Apply when designing a screen:** Each screen should have one primary job. Remove secondary actions from the main view; promote them to overflow menus or detail panels. Every element on the screen must earn its place — if you can't name what task it serves, cut it.

---

### 9. Help Users Recognize, Diagnose, and Recover from Errors
**Essence:** Error messages should be expressed in plain language (no codes), precisely indicate the problem, and constructively suggest a solution.

**Apply when designing a screen:** Place error messages adjacent to the field or action that caused them — not only at the top of the form. Write messages that say what went wrong and how to fix it ("Phone number must be 10 digits" not "Invalid input"). Offer a recovery action where possible (retry button, link to help).

---

### 10. Help and Documentation
**Essence:** Even though it is better if the system can be used without documentation, it may be necessary to provide help. Any such information should be easy to search, focused on the user's task, and not too large.

**Apply when designing a screen:** Embed contextual help at the point of need — tooltip on an ambiguous field, an explainer on a complex setting, a link to relevant docs on an error screen. Don't route users to a generic help center home page when they're mid-task.
