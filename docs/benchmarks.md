# Running and reading the benchmarks

Note: the project used to be called ~~Bobbin~~ Buttonkite. Results labeled "Bobbin" below belong to earlier versions of this project, not to a separate skill.

## Streaming state

`benchmarks/chat-session/` contains the task text, a buggy starter file, and a Node contract test. Use a clean copy of the starter file for every condition. Run the agent on its task first, then score the candidate file.

```sh
npm run benchmark -- /absolute/path/to/chat-session.mjs
```

During 2.0.0 development the same task was run in two separate agent sessions, one with the previous skill and one with the new skill. The user flow and the transport contract were identical. An external test runner scored both outputs with the same nine checks.

| Output | Checks passed |
| --- | --- |
| Buggy starter code | 2/9 |
| Solution produced with the previous skill | 9/9 |
| Solution produced with 2.0.0 | 9/9 |

The checks cover drafts of different conversations, stale callbacks, restarting after Stop, and the order of synchronous callbacks.

## Interface audit

The settings screen in `benchmarks/interface-audit/` was reviewed in separate sessions with ~~Bobbin~~ Buttonkite 2.0.0 (the project's former name), Vercel Web Design Guidelines, and Buttonkite 3.0.0. Each found the same 11 defects, including narrow-screen overflow, a zoom restriction, keyboard focus, an unreachable theme choice, a hidden focus stop, missing real saving, and racing save responses.

Buttonkite measured low contrast for two separate text roles at 2.539:1 and 3.678:1. The bundled contrast tool confirmed these values. It also described the response-order corruption in a repeatable way through delays, and covered both the server write order and the on-screen notification. This scenario was reviewed through the source code.

## Buttonkite 3.2.0 comparison

The criteria for two new tasks were defined first. Each condition ran in a separate agent session with the same task and the same file. Only the selected skill changed. Outputs were scored on source location, impact, fix, and verification advice.

| Scenario | Buttonkite 3.1.0 | Related Vercel skill | Buttonkite 3.2.0 |
| --- | --- | --- | --- |
| Shift-handover interface audit | 11/11 | Web Design Guidelines 11/11 | **11/11** |
| Next.js dashboard performance review | 10/10 | React Best Practices 10/10 | **10/10** |

In the shift-handover task, the native `details` element, the labeled search, the visible focus, and the save-status region were left in as valid checks. Buttonkite 3.2.0 pointed out that setup can stop when storage is blocked, that a failed save loses the draft, that search responses can arrive out of order, and that focus should move to a live control instead of trying to return to a deleted trigger. [Audit task and criteria](../benchmarks/interface-audit/advanced-brief.md)

In the React task all three conditions covered the order of independent requests, the Suspense boundary, the chart bundle, the fields sent to the client, viewer-specific caching, list filtering, stale search responses, and stable row identity. 3.2.0 also suggested taking the time-zone data needed only by the chart off the dashboard shell's critical path, and measuring a long synchronous search separately from re-render cost. [React task and criteria](../benchmarks/react-performance/brief.md)

Scores come from a single source review per scenario. The times and sizes in the fixtures are task inputs. Browser speed and real keyboard behavior need runtime measurement.

## Buttonkite 3.3.0 context and regression check

In a 3.2.0 CLI run with GPT-6 Luna at `medium` effort, Buttonkite scored 7/11 on the interface audit and 9/10 on the React review. The Vercel tools scored 6/11 and 6/10 in the same run. Buttonkite opened eight extra guides on the audit and on HTML generation. On those two tasks its CLI input-token counters were 55% and 101.5% above the related competitor, and 31.9% below on the React review. These counters include cached input.

3.3.0 picks one starting guide per task. In the interface audit it looks for separate evidence of form button type, resubmission during a pending save, focus after a modal, and automatic motion. In the React review, when a long synchronous search is detected, it picks the first step to take away from the input concretely. The single-file HTML guide covers the CSS hiding rule on filtered cards, the visible result count, and a short status announcement.

An independent 3.3.0 check scored 11/11 on the audit and 10/10 on the React review, each opening one extra guide. These results come from different execution conditions. A token and time comparison needs a new run with the same Codex CLI model settings.

In the new HTML output, a `.session[hidden]` rule that overrides the `display: grid` definition of filtered rows was verified in the source. Both HTML outputs of the earlier Luna run lacked this rule. The new example was a single file, its status region announced the filter result, and in the simulated DOM the counts for Everything → Friday → Saturday → Everything came out 3 → 1 → 2 → 3. This check is at the source and JavaScript level. Browser-computed styles and real keyboard interaction have not been measured yet.

## Design briefs

`benchmarks/design/workspace-brief.md` covers the desktop and 320 px layout of a repair workshop with 18 records. ~~Bobbin~~ Buttonkite 2.0.0 (the project's former name), Anthropic Frontend Design, and the current Buttonkite were tried on the same brief. All three drew a visual direction from the workshop's physical materials and defined a separate flow for narrow screens.

The first Buttonkite output separated a draft written locally during a network outage from the server-saved state. If the record had changed elsewhere, it kept the draft after reconnecting and proposed a review. The Anthropic output was more concrete on color, typeface, and desktop measures. In response, a rule to deliver concrete values was added to Buttonkite's design reference. On retry Buttonkite gave four color values, two typography roles, a desktop column measure, a 320 px layout, focus handoff, and save-conflict behavior.

`benchmarks/design/brief.md` contains the mobile cinema booking scenario and its evaluation criteria. In the first attempt both versions produced a venue-specific visual direction and a recovery flow for a sold-out showing. The 2.0.0 output handled the server-confirmed hold time and a payment attempt with an uncertain outcome more clearly. The earlier output was more detailed on the midnight date boundary and on high zoom.

## Single-file HTML and CSS

`benchmarks/design/plain-web-brief.md` contains the single-file offline page task for 3.1.0. In the example produced in one agent session, three sessions were written directly in the HTML. The source check found no external resource paths. The local link, the labeled radio choices, and the native `details` section were verified. In a simulated DOM, JavaScript correctly updated the shown cards and the status text through the Everything → Friday → Saturday → Everything flow. Browser rendering and real keyboard interaction were not measured in this run.

The comparison rests on a single session per condition. The design outputs were design recipes. Visual results, token use, and browser performance need separate measurements. In a new comparison, use the same model, task, and starting conditions. If run time and token cost are wanted, record them separately from task accuracy. [OpenAI's skill evaluation method](https://developers.openai.com/blog/eval-skills)
