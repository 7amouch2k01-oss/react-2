# GitHub Setup & Continuous Deployment Guide

This guide will help you push your React project to GitHub and set up continuous deployment.

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Fill in the details:
   - **Repository name**: `react-checkpoint` (or your preferred name)
   - **Description**: "React class component with profile toggle and pause/resume timer"
   - **Visibility**: Public (for free CI/CD) or Private
   - **Do NOT initialize** with README, .gitignore, or license (we already have these)
5. Click **Create repository**

## Step 2: Push Code to GitHub

After creating the repository, you'll see commands to push an existing repository. Run these commands:

```bash
cd /home/ubuntu/react-checkpoint

# Add remote origin (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/react-checkpoint.git

# Rename branch to main (optional but recommended)
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `react-checkpoint` with your repository name (if different)

## Step 3: Set Up Continuous Deployment with Vercel (Recommended)

Vercel is the easiest way to deploy React apps with automatic deployments on every push.

### Option A: Using Vercel Dashboard

1. Go to [Vercel.com](https://vercel.com) and sign up/login
2. Click **Add New** → **Project**
3. Click **Import Git Repository**
4. Select your GitHub repository
5. Vercel will auto-detect it's a Create React App
6. Click **Deploy**
7. Your app will be live at a Vercel URL!

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to your project
cd /home/ubuntu/react-checkpoint

# Deploy
vercel

# Follow the prompts to link your GitHub account
```

## Step 4: Set Up Continuous Deployment with Netlify

Netlify is another excellent option with automatic deployments.

1. Go to [Netlify.com](https://netlify.com) and sign up/login with GitHub
2. Click **New site from Git**
3. Select **GitHub** and authorize
4. Choose your `react-checkpoint` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click **Deploy site**

## Step 5: Set Up GitHub Actions for CI/CD

GitHub Actions provides free CI/CD directly in GitHub.

Create a file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x]

    steps:
      - uses: actions/checkout@v3
      
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

To use this:
1. Get your Vercel tokens from [Vercel Settings](https://vercel.com/account/tokens)
2. Go to your GitHub repository → **Settings** → **Secrets and variables** → **Actions**
3. Add the secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`

## Deployment Comparison

| Platform | Setup Time | Cost | Auto-Deploy | Custom Domain |
|----------|-----------|------|-------------|---------------|
| **Vercel** | 2 minutes | Free tier available | Yes | Yes |
| **Netlify** | 2 minutes | Free tier available | Yes | Yes |
| **GitHub Pages** | 5 minutes | Free | Via Actions | Yes |
| **Heroku** | 10 minutes | Paid (no free tier) | Yes | Yes |

## Recommended Workflow

1. **Development**: Work locally with `npm start`
2. **Testing**: Run `npm test` before committing
3. **Commit**: `git commit -m "Your message"`
4. **Push**: `git push origin main`
5. **Automatic Deployment**: Vercel/Netlify automatically deploys on push
6. **Live**: Your app is live at the deployment URL

## Environment Variables

If you need environment variables (API keys, etc.):

### For Vercel:
1. Go to your project settings
2. Navigate to **Environment Variables**
3. Add your variables

### For Netlify:
1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add your variables

### In your code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Troubleshooting

**Build fails on deployment:**
- Check logs in Vercel/Netlify dashboard
- Ensure all dependencies are in `package.json`
- Test locally with `npm run build`

**Environment variables not working:**
- Prefix with `REACT_APP_` (required by Create React App)
- Restart deployment after adding variables

**Custom domain not working:**
- Update DNS settings in your domain registrar
- Follow platform-specific DNS setup instructions

## Next Steps

1. Push your code to GitHub
2. Choose a deployment platform (Vercel recommended)
3. Connect your GitHub repository
4. Your app will auto-deploy on every push!

For more help, visit:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
