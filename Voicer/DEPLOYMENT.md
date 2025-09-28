# 🚀 Deployment Guide - AI Song Voice Converter

## Vercel Deployment Options

### **Option 1: Frontend on Vercel + Backend on Railway (Recommended)**

#### **Deploy Frontend to Vercel:**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy Frontend:**
   ```bash
   cd client
   vercel --prod
   ```

4. **Configure Environment Variables in Vercel Dashboard:**
   - `REACT_APP_API_URL` = `https://your-backend-url.railway.app`
   - `REACT_APP_SOCKET_URL` = `https://your-backend-url.railway.app`

#### **Deploy Backend to Railway:**

1. **Go to Railway.app**
2. **Connect your GitHub repository**
3. **Set Root Directory to:** `server`
4. **Add Environment Variables:**
   - `NODE_ENV` = `production`
   - `PORT` = `5000`

### **Option 2: Full-Stack on Vercel**

#### **Deploy Entire App to Vercel:**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from Root Directory:**
   ```bash
   vercel --prod
   ```

4. **Configure Environment Variables:**
   - `NODE_ENV` = `production`
   - `PORT` = `5000`

## 🔧 **Vercel Configuration**

### **vercel.json (Root Directory):**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.js",
      "use": "@vercel/node"
    },
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/index.js"
    },
    {
      "src": "/(.*)",
      "dest": "client/build/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### **client/vercel.json (Frontend Only):**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ],
  "env": {
    "REACT_APP_API_URL": "https://your-backend-url.vercel.app"
  }
}
```

## 📋 **Pre-Deployment Checklist**

### **1. Update API URLs for Production:**

In `client/src/context/SocketContext.js`:
```javascript
const newSocket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000');
```

In `client/src/components/VoiceUpload.js` and other components:
```javascript
const response = await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/upload-voice`, formData, {
  // ... rest of config
});
```

### **2. Environment Variables:**

#### **Frontend (.env.production):**
```
REACT_APP_API_URL=https://your-backend-url.vercel.app
REACT_APP_SOCKET_URL=https://your-backend-url.vercel.app
```

#### **Backend (.env):**
```
NODE_ENV=production
PORT=5000
```

### **3. Build Commands:**

#### **Frontend Build:**
```bash
cd client
npm run build
```

#### **Backend Build:**
```bash
npm install
```

## 🚀 **Deployment Commands**

### **Deploy Frontend Only:**
```bash
cd client
vercel --prod
```

### **Deploy Full-Stack:**
```bash
vercel --prod
```

### **Deploy with Custom Domain:**
```bash
vercel --prod --name your-custom-domain
```

## 🔍 **Vercel API Integration**

### **Using Vercel REST API:**

1. **Get Your Access Token:**
   - Go to Vercel Dashboard → Settings → Tokens
   - Create a new token with appropriate scope

2. **Deploy via API:**
   ```bash
   curl -X POST https://api.vercel.com/v13/deployments \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "ai-song-voice-converter",
       "gitSource": {
         "type": "github",
         "repo": "your-username/your-repo"
       }
     }'
   ```

3. **Check Deployment Status:**
   ```bash
   curl -X GET https://api.vercel.com/v6/deployments \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

## 📊 **Monitoring & Analytics**

### **Vercel Analytics:**
- Real-time performance metrics
- User behavior tracking
- Error monitoring
- Speed insights

### **Custom Monitoring:**
- Add logging to track API usage
- Monitor file upload success rates
- Track conversion completion times

## 🔒 **Security Considerations**

### **Environment Variables:**
- Never commit `.env` files
- Use Vercel's environment variable system
- Rotate API keys regularly

### **File Upload Security:**
- Validate file types and sizes
- Implement rate limiting
- Use secure file storage (AWS S3)

### **API Security:**
- Implement CORS properly
- Add request validation
- Use HTTPS only

## 🎯 **Production Optimizations**

### **Frontend:**
- Enable gzip compression
- Optimize images and assets
- Use CDN for static files
- Implement caching strategies

### **Backend:**
- Add request rate limiting
- Implement proper error handling
- Use connection pooling
- Add health check endpoints

## 📱 **Mobile Optimization**

- Responsive design already implemented
- Touch-friendly interfaces
- Optimized for mobile uploads
- Progressive Web App features

## 🔄 **CI/CD Pipeline**

### **GitHub Actions:**
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🎉 **Post-Deployment**

1. **Test all functionality:**
   - Voice upload
   - Training process
   - Song conversion
   - File downloads

2. **Monitor performance:**
   - Check Vercel analytics
   - Monitor API response times
   - Track error rates

3. **Set up monitoring:**
   - Uptime monitoring
   - Error tracking
   - Performance alerts

---

**Your AI Song Voice Converter is now ready for production deployment! 🚀**
