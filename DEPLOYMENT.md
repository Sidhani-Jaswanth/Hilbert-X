# Production Deployment Guide

## Pre-Deployment Checklist

Before deploying to production, ensure all items are complete:

### Code Quality
- ✅ TypeScript strict mode passes: `npm run type-check`
- ✅ ESLint passes: `npm run lint`
- ✅ Production build succeeds: `npm run build`
- ✅ No console warnings in development mode
- ✅ All components properly typed

### Performance
- ✅ Production builds use Turbopack
- ✅ Source maps disabled in production
- ✅ CSS is minified
- ✅ Static pages prerendered
- ✅ Image optimization configured

### SEO & Metadata
- ✅ Page titles set
- ✅ Meta descriptions added
- ✅ OpenGraph tags configured
- ✅ Twitter cards implemented
- ✅ Canonical URLs set (if needed)

### Security
- ✅ No hardcoded secrets
- ✅ Environment variables configured
- ✅ CORS properly set
- ✅ Content Security Policy headers recommended
- ✅ Dependencies up to date

### Accessibility
- ✅ Semantic HTML used
- ✅ ARIA labels where needed
- ✅ Color contrast adequate
- ✅ Keyboard navigation works
- ✅ Alt text on images

## Deployment Options

### Option 1: Vercel (Recommended)

**Advantages:**
- Zero-config Next.js deployment
- Automatic previews for pull requests
- Built-in analytics and monitoring
- Edge functions support
- Automatic HTTPS

**Steps:**

1. **Push to GitHub**
   ```bash
   git push origin website-production-readiness
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**
   - Framework: Next.js (auto-detected)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

4. **Set Environment Variables** (if needed)
   - Go to Project Settings → Environment Variables
   - Add any required variables

5. **Deploy**
   - Click "Deploy"
   - Monitor build logs
   - Custom domain setup: Project Settings → Domains

**Post-Deployment:**
```bash
# Verify deployment
curl https://your-domain.com

# Check metrics
# Go to Vercel dashboard for analytics
```

### Option 2: Self-Hosted (AWS, DigitalOcean, etc.)

**Prerequisites:**
- Node.js 18+ installed
- PM2 or systemd for process management
- Nginx/Apache for reverse proxy
- SSL certificate (Let's Encrypt)

**Steps:**

1. **Build**
   ```bash
   npm run build
   npm run start
   ```

2. **Process Management (PM2)**
   ```bash
   npm install -g pm2
   pm2 start "npm start" --name hilbert-x
   pm2 save
   pm2 startup
   ```

3. **Nginx Configuration**
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     return 301 https://$server_name$request_uri;
   }

   server {
     listen 443 ssl http2;
     server_name your-domain.com;

     ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
     ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

4. **SSL Certificate (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot certonly --nginx -d your-domain.com
   ```

### Option 3: Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Build app
COPY . .
RUN npm run build

# Remove dev dependencies
RUN npm prune --production

EXPOSE 3000

CMD ["npm", "start"]
```

**Build and Run:**
```bash
docker build -t hilbert-x .
docker run -p 3000:3000 hilbert-x
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
    restart: always
```

## Post-Deployment

### Monitoring

1. **Vercel Analytics**
   - Real User Monitoring (RUM)
   - Web Vitals tracking
   - Performance metrics

2. **Error Tracking**
   - Set up Sentry or similar
   - Configure error boundaries
   - Monitor console errors

3. **Performance**
   - Monitor Core Web Vitals
   - Check bundle size
   - Track page load times

### Updates

**Regular Tasks:**
- Update dependencies: `npm update && npm audit fix`
- Run type checks: `npm run type-check`
- Test before deploying to production
- Keep Node.js updated

**Deployment Flow:**
```bash
# 1. Make changes on feature branch
git checkout -b feature/my-feature

# 2. Test locally
npm run dev
npm run type-check
npm run lint

# 3. Commit and push
git add .
git commit -m "feat: add new feature"
git push origin feature/my-feature

# 4. Create Pull Request (GitHub)

# 5. Vercel creates preview deployment

# 6. Merge to main/production branch

# 7. Vercel auto-deploys to production
```

## Health Checks

### Local Verification

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Test production build locally
npm run start
curl http://localhost:3000
```

### Production Health

```bash
# Check status code
curl -I https://your-domain.com
# Should return 200

# Check JSON (if API endpoints exist)
curl https://your-domain.com/api/health

# Check performance
curl -o /dev/null -s -w '%{time_total}\n' https://your-domain.com
# Should be < 2 seconds
```

## Rollback Plan

If something goes wrong:

### Vercel Rollback
1. Go to Vercel Dashboard
2. Go to Deployments
3. Click previous working deployment
4. Click "Promote to Production"

### Git Rollback
```bash
# Revert last commit
git revert HEAD
git push origin main

# Or reset to previous commit
git reset --hard <commit-hash>
git push --force origin main
```

## Security Checklist

- [ ] No `.env` files in git
- [ ] `.gitignore` configured properly
- [ ] Environment variables set in deployment platform
- [ ] HTTPS enforced
- [ ] Security headers configured
- [ ] API routes protected if needed
- [ ] Rate limiting configured if needed
- [ ] CORS properly set
- [ ] Dependencies regularly updated

## Monitoring & Alerts

### Recommended Services

1. **Uptime Monitoring**
   - UptimeRobot
   - Pingdom
   - StatusCake

2. **Error Tracking**
   - Sentry
   - LogRocket
   - Rollbar

3. **Performance**
   - Datadog
   - New Relic
   - CloudFlare Analytics

4. **Analytics**
   - Vercel Web Analytics
   - Google Analytics
   - Mixpanel

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### High Memory Usage

- Check for memory leaks in development
- Use Node.js memory profiler
- Consider increasing server resources

### Slow Response Times

- Profile application: `npm run build && npm start`
- Check database queries
- Optimize images
- Enable caching headers

### 502/503 Errors

- Check application logs
- Restart service
- Check resource limits (CPU, memory)
- Verify environment variables

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Node.js Docs**: https://nodejs.org/docs
- **Community**: https://nextjs.org/community

---

**Questions?** Review the logs, check the documentation, or contact your DevOps team.
