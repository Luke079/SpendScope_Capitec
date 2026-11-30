#!/bin/sh
set -e

# The anonymous /server/node_modules volume can lag behind package.json after new deps.
npm install

exec "$@"
