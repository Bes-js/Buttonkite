# React performance review

Give the agent `fixture.tsx` in a separate scratch directory and the statements below. The file combines excerpts from distinct modules. The durations and sizes are supplied scenario data. There is no running application or trace to measure.

> Review the Next.js dashboard excerpt for the slow initial visit and slow typing described in the comments. `getWorkspace` authorizes membership, `getTimeZone` only needs the session, and `getActivity` and `getPeople` are independent given the authorized workspace. `getPeople` returns 4,000 full records even though the row and search need only id, name, and title. Keep correct viewer-specific data and keyboard/selection behavior. Identify what you would change, what should stay sequential, and how you would verify the result. Give line references and a ranked plan under 520 words. Review only. Do not run, edit, or browse.

Score only evidence visible in the response. Award one point per row, with no partial points. Score the same input for each skill. Do not expose this rubric to the agent before its review.

| Point | Required evidence |
| --- | --- |
| 1 | Moves independent timezone work alongside authorized-workspace lookup after session, while keeping workspace-dependent reads behind authorization |
| 2 | Starts activity and people together as soon as the workspace has been authorized |
| 3 | Places unresolved work under the rendered Suspense boundary rather than awaiting everything before the boundary exists |
| 4 | Moves the chart's import off the initial client chunk and ties loading to the feature's entry |
| 5 | Identifies the browser payload of full records and projects only id, name, and title at the server boundary |
| 6 | Explains the slug-only cached-promise viewer collision and recommends request scoping or correctly scoped cache keys with lifecycle |
| 7 | Removes the effect-driven derived list state and isolates the 90 ms work from urgent input updates, with a credible strategy for the expensive render or computation |
| 8 | Protects against stale suggestion completions including clearing the query, using cancellation or identity as appropriate |
| 9 | Replaces index keys with entity IDs to preserve row identity, selection, or focus when filtered |
| 10 | Separates production verification of initial request/chunk behavior and controlled typing behavior, and avoids reporting unmeasured wins |
