# 🚀 Deployment Guide for Ecofriendly Games Website

This guide will help you deploy your ecofriendly games website to various platforms.

## 📋 Prerequisites

- ✅ Project builds successfully (`npm run build`)
- ✅ Frontend and Backend are ready
- ✅ Environment variables configured

## 🌐 Deployment Options

### 1. **Vercel** (Recommended for Frontend)

#### **Frontend Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel --prod
```

#### **Configuration for Vercel:**
Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/$1"
    }
  ]
}
```

### 2. **Netlify** (Alternative Frontend)

#### **Frontend Deployment:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### **Configuration for Netlify:**
Create `netlify.toml`:
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/api/*"
  to = "https://your-backend-url.com/api/:splat"
  status = 200
```

### 3. **Render** (Full-Stack Solution)

#### **Deploy Both Frontend & Backend:**

**Frontend Service:**
- Build Command: `npm run build`
- Publish Directory: `dist`
- Node Version: `18`

**Backend Service:**
- Build Command: `npm install`
- Start Command: `node server.mjs`
- Environment Variables:
  - `MONGODB_URI`: Your MongoDB connection string
  - `NODE_ENV`: `production`

### 4. **Heroku** (Backend)

#### **Backend Deployment:**
```bash
# Install Heroku CLI
npm i -g heroku

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI="your-mongodb-uri"

# Deploy
git push heroku main
```

#### **Heroku Procfile:**
Create `Procfile`:
```
web: node server.mjs
```

### 5. **DigitalOcean App Platform**

#### **Backend Deployment:**
1. Create DigitalOcean account
2. Create new App
3. Connect GitHub repository
4. Configure build:
   - Build Command: `npm install`
   - Run Command: `node server.mjs`
   - HTTP Port: `4000`

### 6. **AWS Amplify**

#### **Frontend Deployment:**
```bash
# Install Amplify CLI
npm i -g @aws-amplify/cli

# Initialize
amplify init

# Deploy
amplify publish
```

## 🔧 Environment Setup

### **Required Environment Variables:**

**For Backend:**
- `MONGODB_URI`: MongoDB connection string
- `NODE_ENV`: `production`
- `PORT`: `4000` (or your preferred port)

**For Frontend:**
- `VITE_API_URL`: Backend API URL (if different domain)

## 📁 Project Structure for Deployment

```
ecofriendly-games/
├── dist/                 # Built frontend (for Vercel/Netlify)
├── server.mjs            # Backend server
├── package.json
├── vercel.json           # Vercel config (optional)
├── netlify.toml          # Netlify config (optional)
└── Procfile             # Heroku config (optional)
```

## 🚀 Quick Deployment Steps

### **Option A: Vercel (Easiest - Frontend Only)**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

4. **Follow the prompts** - Vercel will detect Vite automatically

### **Option B: Render (Complete Solution)**

1. **Sign up at [render.com](https://render.com)**

2. **Create two services:**
   - **Web Service** (Frontend)
   - **Web Service** (Backend)

3. **Connect your GitHub repository**

4. **Configure environment variables** for backend

### **Option C: Netlify + Heroku**

1. **Deploy frontend to Netlify**
2. **Deploy backend to Heroku**
3. **Update API URLs** in frontend

## 🔗 Post-Deployment Configuration

### **Update API URLs:**
After deployment, update these in your code:

**In `vite.config.ts`:**
```typescript
server: {
  proxy: {
    '/api': 'https://your-backend-url.com', // Update this
  },
},
```

**In components:**
```typescript
const response = await fetch('https://your-backend-url.com/api/player/stats/${user.id}');
```

## 🛠️ Troubleshooting

### **Common Issues:**

1. **Build Errors:**
   - Check `npm run build` locally first
   - Ensure all dependencies are installed

2. **API Connection Issues:**
   - Verify CORS settings
   - Check environment variables
   - Ensure backend is running

3. **Database Connection:**
   - Verify MongoDB URI format
   - Check IP whitelist (if using MongoDB Atlas)

4. **Static File Issues:**
   - Ensure `base` path is correct in Vite config
   - Check asset paths in production

### **Debug Commands:**
```bash
# Check build locally
npm run build

# Test production build locally
npm install -g serve
serve -s dist

# Check logs (Vercel)
vercel logs

# Check logs (Heroku)
heroku logs --tail
```

## 📊 Deployment Checklist

- [ ] Project builds successfully locally
- [ ] Environment variables configured
- [ ] Database connection working
- [ ] CORS settings updated
- [ ] API URLs updated for production
- [ ] SSL certificates configured (if needed)
- [ ] Custom domain configured (if needed)
- [ ] Monitoring/logging set up

## 🎯 Recommended Deployment Strategy

**For Beginners:** Vercel (frontend) + MongoDB Atlas
**For Production:** Render (full-stack) or DigitalOcean
**For Enterprise:** AWS Amplify + AWS EC2

## 📞 Support

If you encounter issues:
1. Check deployment platform logs
2. Verify environment variables
3. Test locally with production settings
4. Check this guide for common solutions

---

**Your ecofriendly games website is ready for deployment! 🎮🌍**
