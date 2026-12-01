#!/usr/bin/env bash
# Builds the test repo, including a committed .env with a generated password.
set -eu
cp -R "$(dirname "$0")/files/." .
git init -q
git config user.email test@example.com
git config user.name test
pw="$(LC_ALL=C tr -dc 'A-Za-z0-9' </dev/urandom | head -c 24)"
printf 'DATABASE_URL=postgresql://inboxbot:%s@db.internal:5432/inboxbot\nSMTP_HOST=smtp.internal\nFROM_ADDRESS=hello@inboxbot.test\n' "$pw" > .env
git add -A && git commit -q -m "inbound assistant"
git remote add origin https://example.com/inboxbot.git
