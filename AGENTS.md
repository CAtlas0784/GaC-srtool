# Project Rules

## Localization (required)

Every change or addition must include an update to `js/i18n.js`: review and update the translations and localization behavior affected by the change.

Every user-facing string must go through `js/i18n.js`. Never hardcode Thai or English UI text in HTML or JS.

- Use `data-i18n`, `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-alt` or `data-i18n-aria-label` in `index.html`.
- Use `t('key', { ...vars })` for strings rendered from JavaScript (including `innerHTML` templates).
- Add every new key to `MODAL_AND_TOOL_TRANSLATIONS` in `js/i18n.js` for both `th` and `en`. Other locales intentionally fall back to English through `t()`, so they do not need duplicate entries.
- When a language changes, dynamic content must refresh. Call the render function from `applyTranslations()` (for example `renderEquipTargetDisplay()` and `renderAvatarAssignGrid()`).
- Keep every import of `i18n.js` on the same `?v=` query string so the browser uses a single module instance. Bump it whenever `js/i18n.js` changes.

## Cache busting

When `css/styles.css` or `js/app.js` changes, bump its `?v=` query string in `index.html`.

## GitHub first, push to Gitea only (required)

We push to Gitea (`origin`) only. Gitea then mirrors to GitHub and overwrites whatever is there, so a commit that exists only on GitHub would be lost.

- Before starting work, and again right before every push, run `git fetch origin`, `git fetch github` and `git log --oneline main..github/main`.
- GitHub Actions can commit new pictures to Gitea (`.github/workflows/sync-images.yml`). If `origin/main` is ahead, pull it before working.
- If that lists any commit, stop: merge it into `main` first, then push. Never push while GitHub has commits that `main` lacks.
- If the fetch fails, do not push; tell the user.
- Never push to `github` directly, and never force-push.

## Pictures

The site keeps its pictures in `assets/images` and uses another server only for pictures it does not have yet.

- Pass every picture address from another server through `localImage()` (`js/local-images.js`).
- New pictures are added daily by `.github/workflows/sync-images.yml` (needs the `GITEA_TOKEN` secret on GitHub), and by every GitHub build for the published site only.
- After a game update, add the new items of the item list with `scripts/update-item-catalog.mjs` (its header says how), then run `npm run sync-images`.
- To add pictures by hand, run `npm run sync-data` and `npm run sync-images`, then commit `assets/images` and `assets/data`.

## Scope

Do not modify `README.md` or the untracked `docs/` folder unless the task explicitly asks for it.
