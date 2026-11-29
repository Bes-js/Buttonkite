# Accessibility

## Semantics and feedback

- Start with native links, buttons, form controls, headings, landmarks, and lists. Use a tested accessible primitive for composite controls. Use ARIA for semantics native HTML cannot express. Keep role, state, and keyboard behavior aligned.
- Give controls stable accessible names. Associate labels, hints, and errors programmatically. Give meaningful images contextual alternatives and decorative images an empty alternative. Test icon-only actions with assistive technology when available.
- Communicate loading, validation errors, and success where they matter. Use an appropriate live region for non-focus updates that users need to hear. Avoid announcing every change in high-frequency streams. Use text or another perceivable cue alongside color for meaningful states.

## Focus and input

- Verify the tab sequence and visible focus. Keep focused controls visible around sticky regions, the mobile keyboard, or overlays. Ensure hover-revealed actions are available through keyboard and touch. Provide a usable alternative to drag-only actions when the feature supports drag.
- For a modal, choose a useful initial focus target, contain focus while open, and return focus to its trigger or a logical successor on close. For menu and tab patterns, use the keyboard behavior provided by their primitives. Handle Escape and dismissal according to the interaction’s role and avoid losing unsaved work.
- Test contrast for text, indicators, and meaningful control boundaries in supported themes. Check reflow at zoom, larger text, and sufficiently usable hit targets in dense controls. Preserve keyboard operation and information with reduced motion or forced colors when relevant.

Automated accessibility checks can catch missing attributes and contrast failures. Pair them with manual keyboard operation and, when available, a focused screen-reader check of the changed workflow. Consult the [W3C ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) for unfamiliar widget patterns.
