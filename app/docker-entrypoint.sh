#!/bin/sh
set -e

# The anonymous /app/node_modules volume can lag behind package.json after new deps.
npm install

exec "$@"
