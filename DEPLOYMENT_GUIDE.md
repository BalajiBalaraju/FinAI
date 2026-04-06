# FinAI Deployment Guide

We will use **Render** for our Node.js/MongoDB backend and **Vercel** for our beautifully optimized Next.js frontend. Both services provide free/low-cost tiers explicitly configured for CI/CD environments.

## 1. Preparation Checklist
Before you commit and push to a remote GitHub repository, you'll need the appropriate environment keys.

### Production Environment Variables 
```text
# Backend (.env equivalents over on Render)
PORT=5000
NODE_ENV=production
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_hyper_secure_randomly_generated_string_here
OPENAI_API_KEY=your_secured_openai_key
CLIENT_URL=https://finai-yourfrontend.vercel.app

# Frontend (Vercel .env interface)
NEXT_PUBLIC_API_URL=https://finai-backend-xxxxx.onrender.com/api
```

## 2. Deploying the Backend (Render.com)
Render supports automatic deployments of Node.js logic directly from your GitHub repos securely.
1. Sign up on [Render.com](https://render.com/).
2. Create a new **Web Service**.
3. Connect your GitHub repository and point the **Root Directory** explicitly to `backend/`.
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. Expand **Advanced** and deploy all Environmental Variables mapped above.
7. Click **Deploy**. Copy the successful backend `URL` target generated.

## 3. Deploying the Frontend (Vercel)
Vercel is essentially heavily unified around the Next.js framework causing practically zero server configuration on deployment workflows.
1. Create an account on [Vercel](https://vercel.com/) and click **Add New** -> **Project**.
2. Import the identical GitHub Repository previously mapped.
3. Edit the **Root Directory** field and set it natively to `frontend`.
4. Go to **Environment Variables** and insert `NEXT_PUBLIC_API_URL`. Plug in the URL provided from the backend generation earlier (ensure it ends in `/api`).
5. Click **Deploy**. Vercel will process build-time `npm run build`, strip unused CSS outputs natively, generate production optimizations caching heavily, and launch the site.

## 4. Final Security Check
- We previously deployed `helmet` and `Rate Limiting` directly on your backend pipeline; it scales avoiding automated network layer disruptions intelligently.
- Once the Vercel frontend URL is finalized, update `CLIENT_URL` immediately inside Render's Parameter configurations so our explicit CORS configurations successfully block anonymous cross-site network manipulation.
