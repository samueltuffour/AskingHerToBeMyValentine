# Quick Start Guide

## 1️⃣ Install Dependencies

```bash
npm install
```

## 2️⃣ Customize Your Content

Edit `app/page.tsx` and update:

- `GIFT_ARRIVAL_DATE` - Your Amazon delivery date (YYYY-MM-DD format)
- `SWEET_MESSAGE` - Your personalized message for her
- `PHOTOS` - Add photo URLs in the array

## 3️⃣ Test Locally

```bash
npm run dev
```

Visit http://localhost:3000

## 4️⃣ Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com
3. Click "New Project" → Select your repo
4. Click "Deploy"
5. Share the URL!

## 📸 How to Add Photos

### Using Imgur (Easiest):

1. Go to imgur.com
2. Upload your photos
3. Copy the direct image links
4. Paste them in the PHOTOS array

### Format:

```typescript
const PHOTOS = ["https://imgur.com/xxxxx.jpg", "https://imgur.com/yyyyy.jpg"];
```

## 🎨 Customize Colors

Edit the gradient in `app/layout.tsx`:

```tsx
className = "bg-gradient-to-br from-pink-400 via-purple-400 to-red-400";
```

Change the colors to: `from-red-400`, `via-pink-400`, `to-purple-400` (or any Tailwind colors)

## ✅ All Set!

Your Valentine's website is ready to make her day special! 💕

Need help? Check the full README.md
