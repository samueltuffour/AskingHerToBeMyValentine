# 💕 Will You Be My Valentine? 💕

A romantic, interactive Valentine's Day website built with Next.js. Features a gift countdown, sweet message, interactive yes/no buttons, photo slideshow, and final gift arrival countdown.

## Features

✨ **Gift Box Countdown** - Shows how many days/hours/minutes until your gift arrives
💌 **Sweet Message Section** - Display a personalized message for her
❤️ **Interactive Yes/No Buttons** - The more she clicks "No", the smaller it gets (funny!)
📸 **Photo Slideshow** - Beautiful slideshow of your memories together
🎁 **Final Gift Countdown** - Shows when her Valentine's gift will arrive

## Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone or navigate to the project folder:**

```bash
cd AskingHerToBeMyValentine
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
```

3. **Customize your content** in `app/page.tsx`:
   - **Gift Arrival Date**: Change `GIFT_ARRIVAL_DATE` to when your Amazon package will arrive

     ```typescript
     const GIFT_ARRIVAL_DATE = "2026-02-20"; // Change this date
     ```

   - **Your Message**: Replace the message inside `SWEET_MESSAGE`

     ```typescript
     const SWEET_MESSAGE = `Your message here...`;
     ```

   - **Add Photos**: Add photo URLs to the `PHOTOS` array
     ```typescript
     const PHOTOS = [
       "https://your-image-url-1.jpg",
       "https://your-image-url-2.jpg",
       // Add more photos
     ];
     ```

### Running Locally

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see it!

## Deploying to Vercel

Vercel is the easiest way to deploy this. It takes just a few minutes:

1. **Push your code to GitHub** (if not already done):

```bash
git add .
git commit -m "Valentine's Day website"
git push origin main
```

2. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub

3. **Click "New Project"** and select your repository

4. **Vercel will auto-detect Next.js** - just click "Deploy"

5. **Share the URL** with her! 💕

## Adding Photos

### Easy Options:

- **Imgur**: Upload images to Imgur and use the direct image URLs
- **Cloud Storage**: Use Google Drive, Dropbox, or OneDrive (get shareable links)
- **Image Hosting**: Imgbb.com, TinyPic, or similar services

### Example:

```typescript
const PHOTOS = [
  "https://imgur.com/your-image-1.jpg",
  "https://imgur.com/your-image-2.jpg",
  "https://imgur.com/your-image-3.jpg",
];
```

## Customization Tips

- **Change Colors**: Edit the gradient in `app/layout.tsx` and `globals.css`
- **Change Messages**: Edit any text in the components
- **Adjust Timing**: Change animation speeds in the component files
- **Add Music**: You can add background music in the layout

## How It Works

1. **Countdown Page**: Shows gift arrival countdown automatically transitions to the next section when the countdown completes
2. **Message Page**: She reads your sweet message
3. **Question Page**: She answers "Will you be my Valentine?"
4. **Slideshow**: If yes, she sees your photo memories
5. **Gift Countdown**: Final section shows the countdown to her gift arrival

## Technology Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## Troubleshooting

**Photos not showing?**

- Make sure the image URLs are complete (start with http:// or https://)
- Check that the images are publicly accessible
- Ensure CORS allows the images to be displayed

**Countdown not working?**

- Check that `GIFT_ARRIVAL_DATE` is in the future
- Use format: "YYYY-MM-DD"

**Build errors?**

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Tips for Maximum Sweetness 💕

1. Use beautiful photos of you two together
2. Write a heartfelt message
3. Make the dates accurate and set a realistic gift arrival
4. Add emojis to make it fun
5. Share it during a special moment

## Support

If you run into any issues, check the Next.js documentation:

- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

Made with ❤️ for someone special.
