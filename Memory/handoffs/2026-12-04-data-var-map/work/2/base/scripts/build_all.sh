#!/bin/sh
# Phase 2A · rebuild the base from the engine runs and work/1b. The engine runs themselves are count_engine.mjs and count_calendar.mjs (see counts.md).
set -e; cd "$(dirname "$0")"
python3 facts.py > build.log; python3 build_axes.py >> build.log; python3 build_vars.py >> build.log; python3 build_obsolete.py >> build.log; python3 finish_axes.py >> build.log; python3 write_docs.py >> build.log; python3 ../check_base.py | tail -2
