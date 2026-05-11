#!/bin/bash
set -e

echo "================================================"
echo "  VCF Pro - Vercel Deploy"
echo "================================================"
echo ""

if ! command -v node &> /dev/null; then
  echo "ERROR: Node.js not installed. Download from https://nodejs.org"
  exit 1
fi

echo "[1/4] Installing project dependencies..."
npm install

echo ""
echo "[2/4] Installing Vercel CLI..."
npm install -g vercel

echo ""
echo "[3/4] Logging into Vercel (browser will open)..."
vercel login

echo ""
echo "[4/4] Deploying to Vercel (production)..."
vercel --prod

echo ""
echo "================================================"
echo "  SUCCESS - Your site is live on Vercel!"
echo "================================================"
