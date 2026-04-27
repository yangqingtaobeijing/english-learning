#!/bin/bash
set -e
cd "$(dirname "$0")"
npm run build

# Deploy to GitHub Pages
DIST=dist

cd $DIST
git init
git add -A
git commit -m "deploy"
git push -f https://github.com/yangqingtaobeijing/english-learning.git main:gh-pages
cd ..
