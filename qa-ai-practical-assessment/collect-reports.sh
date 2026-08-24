#!/bin/bash
# Collect Playwright reports into repo path for review
# Usage: run after tests: ./collect-reports.sh
mkdir -p PrismStructure/reports/html
mkdir -p PrismStructure/reports
if [ -d "playwright-report" ]; then
  cp -r playwright-report/* PrismStructure/reports/html/ || true
fi
if [ -f "results.xml" ]; then
  cp results.xml PrismStructure/reports/results.xml || true
fi

echo "Reports collected (if present). Commit PrismStructure/reports/* to include execution evidence."
