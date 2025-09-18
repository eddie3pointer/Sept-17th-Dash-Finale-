#!/bin/bash

# Create deployment directory
mkdir -p /tmp/dash-waitlist-deploy

# Copy root-level files
cp App.tsx /tmp/dash-waitlist-deploy/
cp index.html /tmp/dash-waitlist-deploy/
cp package.json /tmp/dash-waitlist-deploy/
cp vite.config.ts /tmp/dash-waitlist-deploy/
cp Attributions.md /tmp/dash-waitlist-deploy/

# Copy directories
cp -r components/ /tmp/dash-waitlist-deploy/components/
cp -r styles/ /tmp/dash-waitlist-deploy/styles/
cp -r supabase/ /tmp/dash-waitlist-deploy/supabase/
cp -r utils/ /tmp/dash-waitlist-deploy/utils/

# Create the ZIP file
cd /tmp
zip -r dash-waitlist-vercel.zip dash-waitlist-deploy/

echo "✅ ZIP created at: /tmp/dash-waitlist-vercel.zip"
echo "📁 Contents:"
cd dash-waitlist-deploy
find . -type f | head -20
echo "... and more"

# Move ZIP to accessible location
mv /tmp/dash-waitlist-vercel.zip /dash-waitlist-vercel.zip
echo "🚀 Ready to upload: /dash-waitlist-vercel.zip"