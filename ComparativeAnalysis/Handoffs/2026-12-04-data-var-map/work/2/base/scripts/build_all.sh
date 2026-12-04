#!/bin/sh
# Phase 2A · rebuild the base from the engine runs and work/1b. The engine runs themselves are count_engine.mjs and count_calendar.mjs (see counts.md).
set -e; cd "$(dirname "$0")"
python3 facts.py > /dev/null; python3 build_axes.py | head -2; python3 build_vars.py | tail -4; python3 build_obsolete.py | head -2; python3 finish_axes.py; python3 ../check_base.py | tail -3
