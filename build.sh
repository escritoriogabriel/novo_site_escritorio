#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist/assets
cp index.html privacy.html 404.html styles.css blog.css script.js site-config.js robots.txt sitemap.xml dist/
cp public/assets/* dist/assets/
cp assets/*.svg dist/assets/
# O manifesto é útil para a camada de desenvolvimento, mas também pode acompanhar o build.
mkdir -p dist/public
cp public/manus-routes.json dist/public/manus-routes.json
