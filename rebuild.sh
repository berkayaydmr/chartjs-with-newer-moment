#!/bin/sh
set -eu
cd "$(dirname "$0")/source"
npm ci --ignore-scripts --legacy-peer-deps
SOURCE_DATE_EPOCH=1604361600 node node_modules/gulp/bin/gulp.js build
