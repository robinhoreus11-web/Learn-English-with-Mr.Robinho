# Source files for the site

`build/` holds the parts the site is assembled from (`python3 make_data.py` then `python3 assemble.py`),
including the lesson content (`foundation_*.py`, `courses.json`, `curriculum.py`).
`db/` holds the Supabase schema and updates (run in order; each one only adds).
The live site files at the top of the repository are generated from these.
