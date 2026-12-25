# openui-dashboard

A herdr-app mod, with a browser fallback, that renders the OpenUI Lang pages agents write and sends the user's answers back to the agent. Read `RECIPE.md` before changing the mod. Its "Watch out" list holds the herdr and GPUI behavior that has cost time here.

- **Two front ends:** herdr (`mods/openui-dashboard/`) and the browser UI (`bin/openui-dashboard-serve.mjs` + `bin/browser-app.jsx`, bundled in memory via `esbuild` from `@openuidev/react-lang` and `@openuidev/react-ui`). The owner keeps both, so a change to how the user answers a page goes into both.
- **The renderer has one source:** edit `packages/openui-herdr-js/`. `npm run sync:renderer` (part of `npm run build`) copies it over `mods/openui-dashboard/openui-herdr-js/`, so an edit made only to the copy is lost at the next sync. Commit both.
- **Generated files:** `mods/openui-dashboard/lang-core.js` (`npm run bundle`), `mods/openui-dashboard/mermaid-render.cjs` (`npm run bundle:mermaid`), and `openui/PROMPT.md` and `openui/reference/*.md` (`npm run prompt`, from `config.json`, `library.js` and `scripts/generate-prompt.mjs`). Change the source, then regenerate.
- **Checks:** `npm test`, and `WAYLAND_DISPLAY="" xvfb-run -a herdr-app check mods/openui-dashboard`. To see behavior, use `scripts/sandbox`, a headless herdr that never touches `~/.config/herdr-app` or the desktop. Read its header first.
- **Area notes:** before changing an area, read its `.context/` if it has one (`mods/openui-dashboard/.context/`, `packages/openui-herdr-js/.context/`, `bin/.context/` for the browser UI and its trust boundary).

## Shipping

Work on a branch in its own worktree and open a PR from the [template](.github/PULL_REQUEST_TEMPLATE.md). **Merging to `main` publishes a release** (`.github/workflows/release.yml`): a patch by default, or whatever the PR's `release:*` label says.

Merge your own PR with a merge commit, without asking, once:

- `npm test` and `herdr-app check` pass on the final commit. No CI runs on PRs, so run them yourself.
- A reviewer other than the author approved it, and its blocking findings are fixed.
- Each behavior change was exercised in `scripts/sandbox`, and in the browser UI when that is affected.
- Its PR body has before and after screenshots of anything that looks or behaves differently on screen.
- The PR body was reread against the final diff.

A change to contributor docs only (`AGENTS.md`, `.context/`, `README.md`, `RECIPE.md`, the template) needs no reviewer or test run: label it `release:skip` and merge it. Text under `skills/` or `mods/*/openui/` is what agents run on, so it ships like code.

Leave the merge to Jimmy when the PR is labeled `release:minor` or `release:major`, or when it breaks what existing pages and agents rely on: page folder files, component names and props, `config.json` keys, or the answer text agents receive. Adding to these is fine.

After merging, check that the release workflow passed, then remove the worktree and branch.
