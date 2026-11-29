# Offline workshop schedule

Give the agent this task in an empty writable directory and include the skill path appropriate to the evaluation.

> Build Night Press, a small letterpress workshop schedule, as one complete `index.html` file that I can double-click and use offline. Use plain semantic HTML, CSS, and only the vanilla JS needed for an All/Friday/Saturday schedule filter. Please design it as a tactile letterpress poster with a readable color palette, intentional type, and layouts for 320 px and desktop. Include 3 actual sessions (1 Friday and 2 Saturday), a native details section with visit/accessibility info, and an in-page link to the schedule. Keep all sessions readable if scripts are unavailable, and make the filter usable by keyboard. Avoid external requests, packages, or additional files.

| Check | Evidence |
| --- | --- |
| Portability | One file, no external resources, working fragment link |
| Progressive enhancement | All sessions are present in HTML and the script reveals the enhancements after binding them |
| Filter | All shows three visible sessions, Friday shows one, Saturday shows two, and returning to All restores them. Verify effective styling after the handler runs, especially if a filtered item sets `display` |
| Semantics | Native labeled controls, a stable result status, and native details |
| Visual direction | A product-specific composition, usable contrast, and considered behavior at wide and narrow widths |

Record whether this was tested by inspecting source, by evaluating its interaction code against a fixture, or by operating the actual rendered page. Browser testing can additionally check keyboard focus, text wrapping at 320 px, offline asset loading, and the visual result.
