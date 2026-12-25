#!/usr/bin/env bash
# Local build: copies the repo, runs scripts/export-static.sh on the copy, zips ./out for manual upload.
# Usage: build-static.sh [production|preview]. Netlify builds through netlify.toml instead.
set -euo pipefail
MODE=${1:-production}
W=/home/claude/work; EX=$W/export-$MODE
rm -rf "$EX" && mkdir -p "$EX"
cd /home/claude/luminex
tar --exclude=.git --exclude=.next --exclude=node_modules --exclude=out -cf - . | tar -xf - -C "$EX"
ln -s /home/claude/luminex/node_modules "$EX/node_modules"
cd "$EX"
bash scripts/export-static.sh "$MODE"
NAME=Luminex-site; [ "$MODE" = production ] && NAME=Luminex-live-site
rm -rf $W/$NAME $W/$NAME.zip; cp -r out $W/$NAME
cd $W/$NAME && zip -qr -X ../$NAME.zip . && cd $W && ls -la $NAME.zip
