# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.0.x | yes |

## What this project runs

Buttonkite is a skill: Markdown guidance, local data files, and a few Node scripts. The scripts make no network calls.

- `bin/buttonkite.mjs` copies the bundled skill into an agent's skills folder (`init`, `update`). It writes only to the target you choose, checks for symlinks, and refuses to overwrite an unmanaged copy until you move it aside.
- `scripts/search.mjs`, `lint-html.mjs`, and `contrast.mjs` read local files and print text.
- `scripts/check-page.mjs` opens a page in a browser through Playwright, which you install yourself. Only run it on pages you trust.

## Reporting a vulnerability

Please do not open a public issue. Use GitHub's private reporting: open the **Security** tab of this repository and choose **Report a vulnerability**. Include the affected version, steps to reproduce, and the impact you see.

You can expect an acknowledgement within 7 days and a fix or an explanation as soon as it is ready. We will credit you in the release notes if you want.

## Things that count

- The installer writing outside the chosen target, overwriting an unmanaged or edited copy, or following symlinks unsafely.
- A script executing content from a data file or from a page it was asked to inspect.
- Guidance in the skill that would lead an agent to leak secrets or install software without asking.
