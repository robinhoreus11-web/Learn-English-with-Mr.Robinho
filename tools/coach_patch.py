"""Adds the shadowing and listening coach: python3 tools/coach_patch.py index.html"""
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read();a='<script defer src="rb-natural-voice.js?v=1"></script>'
if 'rb-coach.js' in s: sys.exit('already there')
assert s.count(a)==1; open(p,'w',encoding='utf-8').write(s.replace(a,a+'<script defer src="rb-coach.js?v=1"></script>'))
