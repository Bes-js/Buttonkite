---
name: buttonkite
description: Design, build, polish, audit, or optimize web interfaces in plain HTML, CSS, vanilla JavaScript, or existing frameworks such as React. Use for UI/UX, responsive layouts, design systems, components, state, accessibility, motion, or performance.
metadata:
  author: Bes-js
  author-url: https://github.com/Bes-js
---

# Buttonkite

## Choose one starting reference

Read the task and affected files first. For a clearly scoped task, choose the closest row below and read only that reference, starting with the relevant heading. Finish that pass before opening more guidance. Open another reference only to resolve a specific decision the first one leaves open. Broad tasks can use the [workflows](references/workflows.md) reference to plan their phases.

Preserve the requested stack, entry point, existing contracts, and keyboard flow. Use native controls where they fit. Complete the actual user path, including reachable failures. Keep reports proportional to the task and cite evidence for each finding.

## References

| Task | First read |
| --- | --- |
| Plain HTML/CSS page with optional JS, offline handoff, or static hosting | [Static delivery](references/static-delivery.md), starting with Single-file page for standalone work |
| Audit an interface or inspect reported issues | [Interface audit](references/interface-audit.md), starting with Source review |
| React/Next.js load or input performance | [React performance](references/react-performance.md) |
| Focused CSS or responsive fix | [CSS layout](references/css-layout-and-styling.md) |
| Document structure, native forms, or navigation | [Semantic HTML](references/semantic-html.md) |
| DOM events, fetch, or vanilla JS behavior | [Vanilla JavaScript](references/vanilla-javascript.md) |
| Visual design or refinement | [Visual direction](references/visual-direction.md) |
| Tokens, themes, or visual-system consistency | [UI and design systems](references/ui-and-design-systems.md) |
| Component APIs | [Component architecture](references/component-architecture.md) |
| React implementation or typing | [React and TypeScript](references/react-and-typescript.md) |
| State ownership, requests, or synchronization | [State and data](references/state-and-data.md) |
| Streaming, offline, or transactions | [Product flows](references/product-flows.md) |
| Motion | [Motion](references/motion.md) |
| Accessibility implementation | [Accessibility](references/accessibility.md) |
| Browser performance beyond React | [Performance](references/performance.md) |
| Explicit test planning or blocked verification | [Verification](references/verification.md) |

## Verify the result

Run the relevant checks at the requested entry point. When rendering is available, exercise the changed flow at meaningful sizes and verify the result the user sees, such as the count of visible rows after filtering. Distinguish source, simulation, and browser evidence.
