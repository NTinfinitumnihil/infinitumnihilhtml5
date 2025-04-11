#!/bin/bash

# Simple deployment script for Infinitum Nihil HTML5 site
# Usage: ./deploy.sh [cloudflare|github]

# Make script executable with: chmod +x deploy.sh

set -e  # Exit on error

# Default deployment target
TARGET=${1:-cloudflare}
SITE_DIR=$(pwd)

echo "Preparing to deploy to $TARGET..."

# Pre-deployment checks
if [ ! -f "$SITE_DIR/index.html" ]; then
    echo "Error: index.html not found. Make sure you're running from the site root directory."
    exit 1
fi

# Optional: Validate HTML (uncomment if html5validator is installed)
# echo "Validating HTML..."
# html5validator

# Deploy based on target
case $TARGET in
    cloudflare)
        echo "Deploying to Cloudflare Pages..."
        echo "To deploy to Cloudflare Pages:"
        echo "1. Install Wrangler: npm install -g wrangler"
        echo "2. Login to Cloudflare: wrangler login"
        echo "3. Run: wrangler pages publish ."
        ;;
        
    github)
        echo "Deploying to GitHub Pages..."
        echo "To deploy to GitHub Pages:"
        echo "1. Push to GitHub: git push origin main"
        echo "2. In repository settings, enable GitHub Pages on the main branch"
        ;;
        
    *)
        echo "Error: Unknown deployment target '$TARGET'"
        echo "Usage: ./deploy.sh [cloudflare|github]"
        exit 1
        ;;
esac

echo "Deployment instructions completed."