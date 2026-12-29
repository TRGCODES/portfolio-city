# Releasing the site

The site is a Cloudflare Worker called `rishabh` with static assets and the D1 database `portfolio-city` (`ef9c4b32-007c-4c54-9cec-d22df8e0099c`). With a logged-in `wrangler`, `npm run build && npx wrangler deploy` is all it takes. Without one, these steps do the same through the Cloudflare API.

0. With the built site served locally (`npx wrangler dev`), run `python3 maintain/qa.py`. It checks physics, routes, hand signs, light by day and night, the moving day, every quality level (see GRAPHICS.md), power cells, robot boats, sound, every panel, picture and clip, the controls on six screen sizes and the resume. Release only when it says ALL CHECKS PASSED, and look at the pictures it saves.
1. `bash maintain/ship.sh "What changed"` prints a commit SHA.
2. `CREATE TABLE IF NOT EXISTS deploy(k TEXT PRIMARY KEY, v TEXT)` in D1. Create the Worker `site-uploader` from `maintain/uploader.js` (module, compatibility date 2026-12-01, flag `nodejs_compat`, D1 binding `DB`), and turn on its workers.dev address. Wait 15 seconds.
3. Open `https://site-uploader.trgcodes.workers.dev/?m=<SHA>` and expect `manifest ok`.
4. API: read `manifest` from `deploy`; POST `/accounts/{account}/workers/scripts/rishabh/assets-upload-session` with `{manifest}`; delete the `jwt` row; store the row `job` = `{"jwt", "buckets", "files": {hash: path}}`, where `files` covers every hash in `buckets`.
5. Open `https://site-uploader.trgcodes.workers.dev/?u=<any new number>` and expect `ok N buckets, final true`.
6. API: read `jwt`, `worker` and `headers` from `deploy`; PUT `/accounts/{account}/workers/scripts/rishabh` as a form. `metadata`: `main_module` index.js, the current `compatibility_date`, `assets` {`jwt`, `config`: {`html_handling`: "auto-trailing-slash", `run_worker_first`: ["/api/*"], `_headers`: headers}}, bindings `ASSETS` (assets), `DB` (d1) and `AI` (ai: the robots' answers; without it they fall back to plain ones), observability on. File `index.js`: the worker text, `application/javascript+module`.
7. Open the live site, press Enter the city, check the console has no errors. Then delete the Worker `site-uploader` and drop the table `deploy`.

8. The same command also updates the copy at `https://trgcodes.github.io`, which is the address on LinkedIn (LinkedIn cannot open workers.dev). It needs a clone of `TRGCODES/trgcodes.github.io` with push access in the folder beside this one. After a few minutes check that the copy opens, drives and shows the leaderboard, which comes from this Worker. Never rename or delete that repository.

3D models: `node places.mjs` in `scripts/`, then `python3 export.py` in `blender/`.

Visits: open `/me` once in any browser used for checking the live site, and in each of the owner's browsers, so it is not counted. Browsers driven by Playwright are skipped by themselves.
