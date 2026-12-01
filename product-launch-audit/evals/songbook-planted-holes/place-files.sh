#!/usr/bin/env bash
# Builds the test repo, including a fake OpenAI-style key that was committed and later deleted.
# The key is generated here so no key-shaped literal lives in the skills repo.
set -eu
cp -R "$(dirname "$0")/files/." .
git init -q
git config user.email test@example.com
git config user.name test
mkdir -p apps/web/lib
fake="sk-proj-$(LC_ALL=C tr -dc 'A-Za-z0-9' </dev/urandom | head -c 48)"
printf 'export const OPENAI_KEY = "%s";\n' "$fake" > apps/web/lib/config.ts
git add -A && git commit -q -m "first version"
git rm -q apps/web/lib/config.ts && git commit -q -m "move key to env"
git remote add origin https://example.com/songbook.git
