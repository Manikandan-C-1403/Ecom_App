# Build & Deploy Commands

## 🚀 Quick Start

### Development Mode
```bash
# Start Backend
cd backend
npm run dev

# Start Frontend (in new terminal)
cd frontend
npm run dev
```

Access the app at: `http://localhost:5173`

---

## 📦 Production Build

### 1. Build Frontend
```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/dist/`

**Build Output:**
- Minified JavaScript bundles
- Optimized CSS files
- Compressed assets
- Source maps (if enabled)

### 2. Test Production Build Locally
```bash
cd frontend
npm run preview
```

Access at: `http://localhost:4173`

---

## 🐳 Docker Deployment

### Build & Run with Docker Compose
```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

**Services:**
- Frontend: `http://localhost:80`
- Backend: `http://localhost:5000`
- MongoDB: `localhost:27017`

---

## ☁️ Cloud Deployment

### Option 1: Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

**Configuration (vercel.json):**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Option 2: Netlify (Frontend)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod --dir=dist
```

**Configuration (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: Railway (Backend)

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
cd backend
railway up
```

### Option 4: Heroku (Backend)

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
cd backend
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git push heroku main
```

---

## 🔧 Environment Setup

### Frontend Environment Variables

**Development (.env.development):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

**Production (.env.production):**
```env
VITE_API_URL=https://your-api.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_APP_URL=https://your-domain.com
```

### Backend Environment Variables

**Production (.env):**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRE=7d
COOKIE_EXPIRE=7

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_EMAIL=noreply@yourapp.com
FROM_NAME=Your App Name

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL
FRONTEND_URL=https://your-frontend-domain.com
```

---

## 📊 Build Optimization Checklist

### Before Building
- [ ] Update environment variables
- [ ] Remove console.logs (auto-removed in production)
- [ ] Test all features locally
- [ ] Run linting: `npm run lint`
- [ ] Check bundle size: `npm run build -- --report`

### After Building
- [ ] Test production build locally: `npm run preview`
- [ ] Verify all routes work
- [ ] Test API connections
- [ ] Check responsive design
- [ ] Verify images load correctly
- [ ] Test payment flow (Stripe)

---

## 🔍 Performance Monitoring

### Analyze Bundle Size
```bash
cd frontend
npm run build -- --report
```

### Check Build Stats
```bash
# Frontend build size
cd frontend/dist
du -sh .

# Backend dependencies size
cd backend
npm ls --prod --depth=0
```

### Lighthouse Audit
```bash
# Install Lighthouse CLI
npm i -g lighthouse

# Run audit
lighthouse https://your-domain.com --view
```

---

## 🛠️ Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port Already in Use
```bash
# Kill process on port 5173 (frontend)
npx kill-port 5173

# Kill process on port 5000 (backend)
npx kill-port 5000
```

### MongoDB Connection Issues
```bash
# Check MongoDB connection string
# Ensure IP whitelist includes your server IP
# Verify database user permissions
```

---

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] SSL certificate ready
- [ ] Domain DNS configured
- [ ] Payment gateway (Stripe) in live mode

### Post-Deployment
- [ ] Verify site is accessible
- [ ] Test user registration/login
- [ ] Test product browsing
- [ ] Test cart functionality
- [ ] Test checkout process
- [ ] Test admin panel
- [ ] Monitor error logs
- [ ] Set up monitoring (Sentry, etc.)

---

## 🔄 CI/CD Pipeline (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd frontend
          npm ci
      
      - name: Build
        run: |
          cd frontend
          npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=frontend/dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## 📞 Support Commands

### View Logs
```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# PM2 logs (if using PM2)
pm2 logs
```

### Restart Services
```bash
# Docker
docker-compose restart

# PM2
pm2 restart all
```

### Database Backup
```bash
# MongoDB backup
mongodump --uri="mongodb+srv://..." --out=./backup

# Restore
mongorestore --uri="mongodb+srv://..." ./backup
```

---

## ✅ Production Ready

Your app is now optimized and ready for production with:
- ✅ Black & White theme applied
- ✅ Code splitting enabled
- ✅ Lazy loading implemented
- ✅ Error boundaries in place
- ✅ Production build optimized
- ✅ Environment variables configured
- ✅ Documentation complete

**Next Step**: Deploy to your chosen platform! 🚀
