# 🚀 Gugugaga World Deployment Guide

This guide will walk you through deploying your Gugugaga World application to production using Vercel and configuring your headless Shopify integration.

---

## 1. Prepare your GitHub Repository

Vercel deploys directly from your Git repository. Ensure your project is pushed to GitHub.

1. Create a new repository on [GitHub](https://github.com/new).
2. Open your terminal in the project directory.
3. Run the following commands to push your code:

```bash
git init
git add .
git commit -m "Initial commit - Production ready"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

*(Note: Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your actual GitHub details).*

---

## 2. Deploy to Vercel

1. Log in to [Vercel](https://vercel.com/dashboard).
2. Click **"Add New..."** > **"Project"**.
3. Import your newly created GitHub repository.
4. Vercel will automatically detect that this is a **Next.js** project.
5. In the **Environment Variables** section, you must add the following keys from your `.env.example` file:

   - `NEXT_PUBLIC_SHOPIFY_DOMAIN` (e.g., `gugugaga-store.myshopify.com`)
   - `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` (Your Shopify Storefront API Token)
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://gugugagaworld.vercel.app` - *Update this later when you add a custom domain*)

6. Click **Deploy**. Vercel will build and launch your site.

---

## 3. Headless Shopify Configuration

To ensure your cart, checkout, and dynamic product pages work perfectly, you need two environment variables from your Shopify Store.

### 1. NEXT_PUBLIC_SHOPIFY_DOMAIN
This is your Shopify store's permanent domain (ending in `.myshopify.com`).
1. Log in to your Shopify Admin.
2. Look at your URL bar or go to **Settings** > **Domains**.
3. Find your `.myshopify.com` domain (e.g., `gugugagaworld.myshopify.com`). Do NOT use your custom domain here.

### 2. NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
This is the secure key that allows your Next.js frontend to securely fetch products and create checkouts.
1. Log in to your Shopify Admin.
2. Go to **Settings** > **Apps and sales channels**.
3. Click **Develop apps** (or enable custom app development if you haven't yet).
4. Click **Create an app** (Name it "Vercel Headless Integration").
5. Click **Configure Storefront API scopes**.
6. Ensure you select the following permissions (Read):
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`
7. Click **Install app**.
8. Copy the **Storefront API access token** (it usually starts with `shpat_` or similar) and paste it into your Vercel Environment Variables.

---

## 4. Custom Domain Connection

1. In your Vercel Dashboard, go to your project's **Settings** > **Domains**.
2. Enter your custom domain (e.g., `gugugagaworld.com`) and click **Add**.
3. Vercel will provide DNS records (an A Record or CNAME).
4. Log in to your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare) and add the DNS records provided by Vercel.
5. Wait a few minutes (up to 24 hours depending on the registrar) for the SSL certificate to generate.
6. Once active, update your `NEXT_PUBLIC_SITE_URL` environment variable in Vercel to match your new custom domain.

---

## 🎉 Congratulations!

Your cinematic Next.js + GSAP + Shopify website is now live! The custom SoundContext, interactive mascot, and 3D Spline elements are fully optimized for production.
