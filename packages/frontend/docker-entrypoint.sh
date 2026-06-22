#!/bin/sh
set -e

BINDING="packages/frontend/node_modules/@rolldown/binding-linux-x64-gnu/rolldown-binding.linux-x64-gnu.node"

# package-lock.json may only list the host OS binding (Windows).
# Stale mounted volumes can leave the Linux Rolldown binding missing in the container.
if [ ! -f "$BINDING" ]; then
  echo "Installing @rolldown/binding-linux-x64-gnu for Linux container..."
  npm install @rolldown/binding-linux-x64-gnu --workspace=packages/frontend --no-save
fi

exec "$@"
