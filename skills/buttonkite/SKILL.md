---
name: buttonkite
description: Design, build, polish, audit, or optimize web interfaces in plain HTML, CSS, vanilla JavaScript, or existing frameworks such as React. Use for UI/UX, responsive layouts, design systems, components, state, accessibility, motion, or performance.
metadata:
  author: Bes-js
  author-url: https://github.com/Bes-js
---

# Buttonkite

## Start with the actual task

Identify the user journey, entry point, constraints, and existing conventions. Follow the requested stack and launch method. Use native elements for interactions they already handle. Add vanilla JavaScript only when the permitted stack includes it and the behavior needs it. In an existing framework, keep its boundaries and patterns.

Use the relevant [workflow](references/workflows.md) section for design, build, refine, review, or performance. Route by what the task changes. Start with the most relevant reference and headings. Add another only when an unresolved decision spans its topic. For a CSS-only repair, start in the CSS reference and the affected styles. For a standalone page, start with HTML and the appropriate CSS sections. Load JavaScript, React, or delivery guidance when those concerns enter the task.

Deliver the real path through the product. For new visual work, use realistic content and make the first action clear at wide and narrow widths. Preserve contracts, keyboard behavior, focus, and drafts when reachable failures interrupt the flow. Give mutable state an owner and reuse existing primitives before introducing abstractions.

## References

| When the task involves | Read |
| --- | --- |
| Standalone pages, markup structure, navigation, forms | [Semantic HTML](references/semantic-html.md) |
| CSS layout, responsive reflow, cascade, or styling bugs | [CSS layout and styling](references/css-layout-and-styling.md) |
| Native interactions, DOM updates, async browser JavaScript | [Vanilla JavaScript](references/vanilla-javascript.md) |
| Single-file output, static hosting, fonts, or responsive media | [Static delivery](references/static-delivery.md) |
| Visual direction or design tokens | [Visual direction](references/visual-direction.md) · [UI and design systems](references/ui-and-design-systems.md) |
| Component API or framework-specific behavior | [Component architecture](references/component-architecture.md) · [React and TypeScript](references/react-and-typescript.md) for matching stacks only |
| React or Next.js loading, rendering, or input latency | [React performance](references/react-performance.md) |
| State ownership, async races, offline, or transactional flows | [State and data](references/state-and-data.md) · [Product flows](references/product-flows.md) |
| Motion or accessibility | [Motion](references/motion.md) · [Accessibility](references/accessibility.md) |
| Audit, performance diagnosis, or verification | [Interface audit](references/interface-audit.md) · [Performance](references/performance.md) · [Verification](references/verification.md) |

## Verify the result

Run the relevant checks at the requested entry point. When rendering is available, inspect the output at meaningful widths and exercise the changed interaction and reachable interruptions. Recheck after fixes. Keep source inferences, simulated results, and browser measurements distinct.
