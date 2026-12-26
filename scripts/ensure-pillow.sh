#!/bin/sh
# Pillow for scripts/sync-images.mjs on a build machine, whichever way it allows.
as_root() { if [ "$(id -u)" = 0 ]; then "$@"; else sudo "$@"; fi; }
python3 -c "import PIL" 2>/dev/null && exit 0
python3 -m pip install --quiet pillow 2>/dev/null && exit 0
as_root apt-get update -qq && as_root apt-get install -y -qq python3-pil
