#!/usr/bin/env python3
"""Move the test version to the live site. Run it only after the owner approves the test version
(«ارفع على الأساسي»), then commit and push.

  python3 tools/promote.py --dry-run   # show what would change
  python3 tools/promote.py             # do it

What it does (safe to run twice):
  1. index.html <- beta.html. The two files are meant to be identical: the «test version» label and anything
     else that is only for testing must check location.pathname, never be edited out by hand.
  2. Adds the visit counters (GoatCounter + rb-stats.js) to the separate pages.
  3. Renames the borrowed course name on the story-lessons page.
  4. Removes account.html, the old version with passwords (the platform is free and has no accounts).
Before a big promotion, save the live state as a backup branch:  git push origin HEAD:refs/heads/reference-<name>
"""
import pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DRY = '--dry-run' in sys.argv
COUNTER = ('<script data-goatcounter="https://moatazrobinho.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>'
           '<script defer src="{up}rb-stats.js?v=3"></script>')
PAGES = {  # page: how to reach the site root from it
    'novels/index.html': '../', 'novels/sources.html': '../', 'story-listening/index.html': '../',
    'rb-shadowing.html': '', 'rb-first-visit.html': '', 'robinho-guide.html': '',
}
RENAME = {'story-listening/index.html': [('Effortless English', 'Robinho Story Method')]}


def say(msg):
    print(('[dry-run] ' if DRY else '') + msg)


def main():
    beta, live = ROOT / 'beta.html', ROOT / 'index.html'
    if not beta.exists():
        sys.exit('beta.html is missing: nothing to promote')
    b = beta.read_text(encoding='utf-8')
    for must in ('rb-stats.js', 'rb-admin.js', 'goatcounter'):
        if must not in b:
            sys.exit(f'beta.html has no {must}: stop')
    if live.read_text(encoding='utf-8') != b:
        say('index.html <- beta.html')
        if not DRY:
            live.write_text(b, encoding='utf-8')
    else:
        say('index.html already matches beta.html')

    for rel, up in PAGES.items():
        p = ROOT / rel
        if not p.exists():
            say(f'skip {rel} (missing)')
            continue
        s = p.read_text(encoding='utf-8')
        t = s
        if 'rb-stats.js' not in t:
            if t.count('</head>') != 1:
                sys.exit(f'{rel}: expected one </head>')
            t = t.replace('</head>', COUNTER.format(up=up) + '</head>')
        for old, new in RENAME.get(rel, []):
            t = t.replace(old, new)
        if t != s:
            say(f'update {rel}')
            if not DRY:
                p.write_text(t, encoding='utf-8')

    acc = ROOT / 'account.html'
    if acc.exists():
        say('remove account.html (old version with passwords)')
        if not DRY:
            subprocess.run(['git', 'rm', '-q', 'account.html'], cwd=ROOT, check=True)
    say('done. Now test the live pages, then: git add -A && git commit && git push')


if __name__ == '__main__':
    main()
