<!-- Describe the PR's final state, not how it got there, for a reader who
     knows nothing about this area: what changes for the person using the
     dashboard, why, what it looks like, what it risks, and how we know it
     works. Explain a term the first time it appears and link what you refer
     to. Say each thing once.

     Title: merging publishes a release whose notes list PR titles, so write
     it as the change a user notices.

     Every ## section is required. When one doesn't apply, keep the heading
     and write "None." with the reason. -->

## What changes

<!-- One bullet per change that a user, or an agent writing pages, will
     notice, in their terms. A refactor, test, docs or tooling change nobody
     can notice says "None." and why. -->

- <what someone sees now>

## Why

<!-- The problem and who it hurts, with evidence of the old behavior: a
     screenshot, output, a reproduction. Link the issues it fixes
     ("Fixes #N"). -->

## Examples

<!-- One ### block per behavior change: the page or `.oui` patch used, the
     steps, and Before and After. A change someone can see needs screenshots,
     or a video for motion: before and after for a fix, after only for
     something new. Upload them with `gh pr edit --attach <file>`, never
     commit them. When nothing looks different, replace the table with "No
     visual change" and why.
     Take them in `scripts/sandbox` or a test browser, with made-up page
     content: this repo is public and uploads can't be deleted. -->

### <behavior change>

1. Setup: ...
2. ...
3. Expect: main ... This branch ...

| Before | After |
|---|---|
| ![Before: <what it shows>](before.png) | ![After: <what it shows>](after.png) |

## Design decisions

<!-- For each decision that shaped the change: the problem, what this PR
     decides, and what it rules out and why. "None." when there was no
     design choice. -->

1. **<decision>.** <problem>. <what this PR decides>. Ruled out: <alternative and why>.

## Compatibility and risk

<!-- Write "None." with the reason for an item that doesn't apply.
     - Front ends: herdr and the browser both get a change to how the user
       answers a page. If only one changed, say why.
     - Existing pages and agents: page folder files, components and their
       props, `config.json`, and the answer text agents receive.
     - Speed: herdr kills a render after 50 ms and blocks every terminal
       while mod code runs. Give before and after timings when render, sync
       or query code changed.
     - Where to look: the riskiest files or behaviors. -->

- Front ends:
- Existing pages and agents:
- Speed:
- Where to look:

## Verification

<!-- What you ran and what you saw.
     - herdr: each behavior change exercised in `scripts/sandbox`. The
       fixture suite passing doesn't show a change works.
     - Browser: the same through `npm run serve`, when it is affected.
     - Review: who or which model reviewed it, and what that review changed.
     - Not exercised: what you didn't run, and why.
     - Gates: `npm test` and `herdr-app check`, on the final commit. When
       generated files or the renderer changed, `npm run build` leaves no
       diff. -->

- herdr:
- Browser:
- Review:
- Not exercised:
- Gates:

## Deferred

<!-- What this PR leaves out or found broken, each with its issue. "None." if
     nothing. -->

<!-- Release label: none publishes a patch release on merge. `release:minor` or
     `release:major` bumps that instead. `release:skip` publishes nothing: use
     it when nothing under mods/, packages/, bin/ or skills/ changed. -->
