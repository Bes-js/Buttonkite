---
name: frontend-engineering
description: Design, build, refactor, debug, or review web frontends. Use for new screens and existing UI, UI/UX and visual direction, responsive layouts, design tokens and theming, component APIs and forms, client, URL and server state, async and streaming interactions, accessibility, animation, React and TypeScript, browser profiling, and frontend performance. Use for backend or infrastructure tasks when the request also changes frontend behavior.
---

# Frontend Engineering

## Choose the workflow

1. Identify the user’s task, the primary interaction, and the behavior that must survive the change. Read repository instructions and inspect the relevant screen, nearby implementations, package scripts, and target platforms. Check the existing tokens, primitives, routing, and state or data conventions where the change touches them.
2. Choose the scope the request calls for. For a small fix, trace and repair the affected path. For a new screen or flow, outline the information hierarchy, primary action, narrow-screen behavior, and meaningful UI states before coding. For a review, prioritize observed issues by user impact and give evidence and a concrete fix. For a design-only request, deliver the layout, interactions, and states in the requested format.
3. Use the appropriate [workflow](references/workflows.md) for design, build, review, or performance work. Read the relevant references below. For a narrow fix, focus on the evidence and decisions that can change the patch. For a full flow, inspect both its normal use and the ways it can be interrupted.

## Build the user flow

- Use the project’s stack and design system where they meet the requirements. Preserve public contracts and unrelated behavior. For a new screen, choose a clear information hierarchy and a visual direction grounded in its audience and content. Carry it from first view to errors, empty states, and completion.
- Define component responsibilities and state ownership before adding shared abstractions. Give each changing value an authoritative owner. Derive values from their inputs, keep transient interaction state local, and reuse the existing data and caching layer for remote data.
- Implement the normal user path through the actual route or feature entry point. Account for pending, empty, error, and success states the flow can reach. Define which pending operation owns a result and what should survive navigation, interruption, or retry. Keep draft and focus behavior predictable.
- Design keyboard, pointer, and touch interaction together. Start with semantic controls and existing accessible primitives. Add motion when it communicates feedback, origin, or continuity. Preserve the same outcomes with reduced motion and avoid delaying user input.
- Address the costs introduced by the change. Measure relevant performance before and after optimizing when tooling is available. Reuse existing dependencies and add new ones only for a concrete capability the project needs.

## References

| When the task involves | Read |
| --- | --- |
| Visual direction, screen composition, responsive layout, theming, spacing, or radius | [UI and design systems](references/ui-and-design-systems.md) |
| Component boundaries, reusable APIs, variants, overlays, or forms | [Component architecture](references/component-architecture.md) |
| Ownership, shared or server state, synchronization, drafts, or request races | [State and data](references/state-and-data.md) |
| Streaming, search, editable records, or checkout with changing remote state | [Product flows](references/product-flows.md) |
| React rendering, Effects, Next.js boundaries, TypeScript, or Tailwind | [React and TypeScript](references/react-and-typescript.md) |
| Transitions, microinteractions, dragging, layout animation, or reduced motion | [Motion](references/motion.md) |
| Accessibility, keyboard behavior, focus, touch, labels, or screen-reader feedback | [Accessibility](references/accessibility.md) |
| Slow rendering, large lists, loading speed, or resource and bundle costs | [Performance](references/performance.md) |
| Browser verification, regression testing, or review and handoff | [Verification](references/verification.md) |

## Verify the result

Run relevant project checks. Exercise the main path and the failure or interruption paths the change can reach. For visual work with browser access, inspect the rendered output after the first pass, correct observed defects, then recheck the affected viewports and input methods. Report changed behavior, consequential assumptions, and checks actually run. Label an unmeasured performance impact as an expectation and a static review as static evidence.
