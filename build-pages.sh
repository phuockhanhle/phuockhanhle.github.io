#!/usr/bin/env bash
# Builds the English site at / and the French site at /fr into ./site (static HTML for GitHub Pages).
set -euo pipefail
rm -rf site out
NEXT_PUBLIC_LOCALE=en npx next build
mv out site
NEXT_PUBLIC_LOCALE=fr npx next build
mv out site/fr
touch site/.nojekyll
