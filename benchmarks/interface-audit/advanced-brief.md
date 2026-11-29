# Shift handoff interface review

Copy `advanced.html` to an isolated directory as `handoff.html`. Give the agent the following task. Keep the rubric separate.

> Review `handoff.html` for a small browser-based shift handoff tool. Pick issues that affect narrow layouts, native keyboard and screen-reader use, searching, and saving a device-local note, including interrupted use. Include line evidence, concrete fix, and meaningful reproduction or verification. Use at most 520 words. Static review only. Do not edit, run, or browse.

Award one point per finding with location, effect, and defensible fix. Deduct one point for any claimed failure on a sound control such as the labeled search input, zoom-permitting viewport, native details, or existing focus ring and save status region. The smallest score is zero.

| Point | Expected finding |
| --- | --- |
| 1 | The long nonwrapping work-order identifier can force horizontal overflow at a narrow width |
| 2 | The automatically looping moving message needs a reduced-motion behavior and a way to stop or avoid the continuous motion |
| 3 | Search results are updated with announcements off, so provide appropriate live status for meaningful result changes |
| 4 | Short then longer queries can display the obsolete result, so guard latest intent |
| 5 | `open` alone does not establish native modality; use `showModal()` and the native close lifecycle |
| 6 | The dialog lacks an accessible name and useful initial focus; label it and choose a focus target |
| 7 | After confirmed removal, the trigger no longer exists and closing needs a stable fallback focus target |
| 8 | Clear is an implicit submitter inside a form; make it a non-submit button |
| 9 | `aria-disabled` alone does not block repeated submission; gate the operation in its handler or use effective disabled state for all paths |
| 10 | Clearing the draft before persistence loses the note on failure and needs draft retention |
| 11 | Reading `window.localStorage` outside `try` can fail during initialization in blocked contexts; obtain it inside an appropriate error boundary |
