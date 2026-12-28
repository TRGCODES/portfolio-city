"""python3 maintain/mirror.py <folder>: turns dist/ into the GitHub Pages copy (https://trgcodes.github.io) inside <folder>."""
import os, re, shutil, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = sys.argv[1]; HOME = 'https://rishabh.trgcodes.workers.dev'; HERE = 'https://trgcodes.github.io'
# Old files in assets/ stay, so a page opened just before an update can still load its parts
for f in os.listdir(OUT):
    if f in ('.git', 'assets'): continue
    p = os.path.join(OUT, f); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
shutil.copytree(os.path.join(ROOT, 'dist'), OUT, dirs_exist_ok=True)
rules = re.search(r'Content-Security-Policy: (.+)', open(os.path.join(OUT, '_headers')).read()).group(1); os.remove(os.path.join(OUT, '_headers'))
rules = rules.replace("connect-src 'self'", f"connect-src 'self' {HOME}").replace("; frame-ancestors 'none'", '')
for name, path in (('index.html', '/'), ('resume.html', '/resume'), ('stats.html', '/stats'), ('me.html', '/me')):
    p = os.path.join(OUT, name); s = open(p).read(); s = s.replace(HOME + '/img/', HERE + '/img/')
    s = re.sub(r'(<meta charset="utf-8">)', r'\1' + f'<meta http-equiv="Content-Security-Policy" content="{rules}"><meta name="referrer" content="strict-origin-when-cross-origin"><meta property="og:url" content="{HERE}{path}">', s, count=1); open(p, 'w').write(s)
open(os.path.join(OUT, '.nojekyll'), 'w').close()
open(os.path.join(OUT, '404.html'), 'w').write('<!doctype html><meta charset="utf-8"><title>Taking you to the city</title><meta http-equiv="refresh" content="0;url=/"><a href="/">Open the city</a>')
open(os.path.join(OUT, 'README.md'), 'w').write(f'# Rishabh Gotawat\'s robotics city\n\nMy resume as a 3D city you can drive through: {HERE}\n\nThis is the built site. The source is in https://github.com/TRGCODES/portfolio-city\n')
