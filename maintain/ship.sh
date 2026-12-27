#!/bin/bash
# bash maintain/ship.sh "What changed": builds, pushes the source to main and the built site to the `site` branch, prints the commit to release
set -e; cd "$(dirname "$0")/.."; ROOT=$PWD; OUT=$(mktemp -d); npm run build >/dev/null; npm test >/dev/null
export GIT_AUTHOR_NAME="Rishabh Gotawat" GIT_AUTHOR_EMAIL="108739012+TRGCODES@users.noreply.github.com"; export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
git add -A; git commit -qm "$1" || true; git push -q origin HEAD:main; git fetch -q origin site; git worktree add -qf --detach "$OUT" origin/site; cd "$OUT"; git rm -rq .; cp -r "$ROOT/dist/." .; "$ROOT/node_modules/.bin/esbuild" "$ROOT/worker/index.js" --bundle --format=esm --charset=utf8 --log-level=error --outfile=_worker_source.txt
python3 - <<'P'
import hashlib, os, json
m = {}
for d, _, fs in os.walk('.'):
    if '.git' in d.split(os.sep): continue
    for f in fs:
        r = '/' + os.path.relpath(os.path.join(d, f), '.')
        if f == '.git' or r in ('/_headers', '/_worker_source.txt', '/_manifest.json'): continue
        b = open(os.path.join(d, f), 'rb').read(); m[r] = {'hash': hashlib.sha256(b + os.path.splitext(f)[1].encode()).hexdigest()[:32], 'size': len(b)}
json.dump(m, open('_manifest.json', 'w'))
P
git add -A; git commit -qm "Site build"; git push -q origin HEAD:site; git rev-parse HEAD; cd "$ROOT"; git worktree remove --force "$OUT"
# The copy on GitHub Pages, https://trgcodes.github.io (the address linked on LinkedIn). It needs a clone of TRGCODES/trgcodes.github.io beside this folder
M="${MIRROR:-$ROOT/../trgcodes.github.io}"; if [ -d "$M/.git" ]; then git -C "$M" pull -q --ff-only; python3 maintain/mirror.py "$M"; git -C "$M" add -A; git -C "$M" commit -qm "$1" || true; git -C "$M" push -q origin HEAD:main; echo "GitHub Pages copy pushed"; else echo "GitHub Pages copy NOT updated: clone TRGCODES/trgcodes.github.io to $M"; fi
