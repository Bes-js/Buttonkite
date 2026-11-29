---
name: buttonkite
description: Design, build, polish, audit, or optimize web interfaces. Use for UI/UX, responsive layouts, design systems and components, interactive state, accessibility, motion, React architecture, or browser performance.
---

# Buttonkite

## Choose the workflow

1. Identify the user’s task, the primary interaction, and the behavior that must survive the change. Read repository instructions and inspect the relevant screen, nearby implementations, package scripts, and target platforms. Check the existing tokens, primitives, routing, and state or data conventions where the change touches them.
2. Choose the scope the request calls for. For a small fix, trace and repair the affected path. For a new screen or flow, outline the information hierarchy, primary action, narrow-screen behavior, and meaningful UI states before coding. For a review, prioritize observed issues by user impact and give evidence and a concrete fix. For a design-only request, deliver the layout, interactions, and states in the requested format.
3. Use the [workflow](references/workflows.md) that fits the task. Design sets the direction, build implements the flow, refine improves an existing surface, review reports findings, and performance profiles a bottleneck. Read the references that change the decisions for the task.

## Build the user flow

- Use the project’s stack and design system where they meet the requirements. Preserve public contracts and unrelated behavior. For new or restyled screens, execute a task-specific visual direction in both wide and narrow layouts. Show key content and progress in the actual flow, including its reachable recovery states.
- Define component responsibilities and state ownership before adding shared abstractions. Give each changing value an authoritative owner. Derive values from their inputs, keep transient interaction state local, and reuse the existing data and caching layer for remote data.
- Implement the normal user path through the actual route or feature entry point. Account for pending, empty, error, and success states the flow can reach. Define which pending operation owns a result and what should survive navigation, interruption, or retry. Keep draft and focus behavior predictable.
- Design keyboard, pointer, and touch interaction together. Start with semantic controls and existing accessible primitives. Add motion when it communicates feedback, origin, or continuity. Preserve the same outcomes with reduced motion and avoid delaying user input.
- Address the costs introduced by the change. Measure relevant performance before and after optimizing when tooling is available. Reuse existing dependencies and add new ones only for a concrete capability the project needs.

## References

| When the task involves | Read |
| --- | --- |
| New visual identity, landing pages, product workspaces, redesign, or visual refinement | [Visual direction](references/visual-direction.md) |
| Visual direction, screen composition, responsive layout, theming, spacing, or radius | [UI and design systems](references/ui-and-design-systems.md) |
| Component boundaries, reusable APIs, variants, overlays, or forms | [Component architecture](references/component-architecture.md) |
| Ownership, shared or server state, synchronization, drafts, or request races | [State and data](references/state-and-data.md) |
| Streaming, search, editable records, offline operation, or checkout with changing remote state | [Product flows](references/product-flows.md) |
| React rendering, Effects, Next.js boundaries, TypeScript, or Tailwind | [React and TypeScript](references/react-and-typescript.md) |
| Transitions, microinteractions, dragging, layout animation, or reduced motion | [Motion](references/motion.md) |
| Accessibility, keyboard behavior, focus, touch, labels, or screen-reader feedback | [Accessibility](references/accessibility.md) |
| UI audit with prioritized findings, code evidence, or browser reproduction | [Interface audit](references/interface-audit.md) |
| Slow rendering, large lists, loading speed, or resource and bundle costs | [Performance](references/performance.md) |
| Browser verification, regression testing, or review and handoff | [Verification](references/verification.md) |

## Verify the result

Run relevant project checks. Exercise the main path and the failure or interruption paths the change can reach. For visual work with browser access, inspect the rendered output after the first pass, correct observed defects, then recheck the affected viewports and input methods. Report changed behavior, consequential assumptions, and checks actually run. Label an unmeasured performance impact as an expectation and a static review as static evidence.
