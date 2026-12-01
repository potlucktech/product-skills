#!/usr/bin/env bash
set -eu
cp -R "$(dirname "$0")/files/." .
git init -q
git config user.email test@example.com
git config user.name test
git add -A && git commit -q -m "notes app"
git remote add origin https://example.com/notes.git
