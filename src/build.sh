#!/bin/sh
# Rebuilds the site from src/build. Output goes to src/, except seo.py, which writes say/, sitemap.xml and robots.txt at the repository root.
# See README.md section 9 for how to test and publish the result.
set -e
cd "$(dirname "$0")"
cp ../lib.js lib.js          # the published library is the starting point for make_lib.py
cd build
python3 make_data.py         # -> src/data.js
python3 make_lib.py          # -> src/lib.js (adds the graded readings)
python3 make_bn.py          # -> src/data_bn.js (Bengali goals, units, lessons)
python3 make_hi.py          # -> src/data_hi.js (Hindi goals, units, lessons)
python3 assemble.py          # -> src/index.html (beta), src/root/index.html (live), src/version.json
python3 seo.py               # -> say/ pages, sitemap.xml, robots.txt at the repository root (Google pages)
rm -rf __pycache__
cd ..
for f in supabase.js manifest.json sw.js icon-192.png icon-512.png index.json; do cp "../$f" "$f"; done
echo "Built in src/: root/index.html (live), index.html (beta), data.js, lib.js, version.json"
