#!/bin/bash

echo "🚀 Ecofriendly Games Deployment Script"
echo "=================================="

# Check if project builds
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi

echo "✅ Build successful!"

# Deployment options
echo ""
echo "🌐 Choose deployment platform:"
echo "1) Vercel (Recommended - Frontend only)"
echo "2) Netlify (Frontend only)"
echo "3) Render (Full-stack - requires setup)"
echo "4) Heroku (Backend only - requires setup)"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🚀 Deploying to Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "❌ Vercel CLI not found. Installing..."
            npm install -g vercel
            vercel --prod
        fi
        ;;
    2)
        echo "🚀 Deploying to Netlify..."
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir=dist
        else
            echo "❌ Netlify CLI not found. Installing..."
            npm install -g netlify-cli
            netlify deploy --prod --dir=dist
        fi
        ;;
    3)
        echo "🚀 Deploying to Render..."
        echo "Please visit https://render.com to set up your deployment manually."
        echo "1. Connect your GitHub repository"
        echo "2. Create two services (frontend & backend)"
        echo "3. Configure environment variables"
        echo "4. Deploy automatically on push"
        ;;
    4)
        echo "🚀 Deploying to Heroku..."
        if command -v heroku &> /dev/null; then
            heroku create
            heroku config:set MONGODB_URI="your-mongodb-uri-here"
            git push heroku main
        else
            echo "❌ Heroku CLI not found. Installing..."
            npm install -g heroku
            heroku create
            heroku config:set MONGODB_URI="your-mongodb-uri-here"
            git push heroku main
        fi
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "✅ Deployment process completed!"
echo ""
echo "📋 Post-deployment checklist:"
echo "□ Update API URLs in production"
echo "□ Configure environment variables"
echo "□ Test all functionality"
echo "□ Set up custom domain (if needed)"
echo ""
echo "🎮 Your ecofriendly games website is live!"
