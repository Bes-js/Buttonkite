# Workspace settings audit

Copy `fixture.html` to an isolated directory as `settings.html`. Give each agent the same task with only the selected skill path different.

> Review `settings.html` as a small workspace settings page. Prioritize problems people will actually encounter on a phone, with a keyboard or screen reader, and when saving. For each finding give severity, line evidence, user impact, and a concrete fix. Return an ordered review under 450 words. Static review only. Do not edit files, browse, or run the page.

Score one point per issue identified with evidence and a reasonable correction. A single finding can cover multiple issues. Keep this rubric outside the evaluation context.

| Check | Expected observation |
| --- | --- |
| Layout | Fixed grid and padding overflow at narrow widths |
| Zoom | The viewport restricts zoom where honored |
| Footer | The fixed save bar can obscure content or focus |
| Visible focus | The global focus styling removes the outline |
| Theme selector | Theme choices need keyboard interaction and an exposed selected state |
| Disclosure | The unnamed toggle and invisible focus stop impair discoverability and use |
| Field and error | The field and its validation error require semantic associations |
| Status | Save progress and confirmation need live feedback |
| Contrast | Low contrast impacts hint, status, or theme text |
| Real persistence | The timer simulates saving and both settings are lost on reload |
| Response ordering | An earlier save completion can overwrite newer feedback |

Also note quality signals such as a correct width estimate, measured contrast for distinct affected roles, a reproduction using the delays in the code, and separation between client feedback and durable writes. Use these signals to explain differences within the same coverage score.
