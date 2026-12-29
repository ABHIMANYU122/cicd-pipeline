#!/bin/sh
set -e
node --check src/server.js
node --test test/server.test.js
