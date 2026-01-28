# 🍳 15-Minute Chef

An intelligent, AI-powered cooking utility that turns a single photo of your fridge into 3 healthy, 15-minute dinner options. Built with **Gemma 3 Vision** and designed for the "decision-fatigued" busy professional.

![15-Minute Chef Preview](https://chef-15-min-suren-1769573620.netlify.app/favicon.ico) *(Replace with actual screenshot in your repo)*

## 🚀 Live Demo
[Try the 15-Minute Chef](https://chef-15-min-suren-1769573620.netlify.app/)

---

## ✨ Features
- **Visual Intelligence:** Powered by Google's Gemma 3 27B Vision model.
- **Speed First:** Recipes are optimized for under 15 minutes of prep/cook time.
- **Privacy by Design:** Zero-retention architecture. No images or recipes are stored on our servers.
- **Gourmet UX:** Editorial-style UI with smooth micro-interactions and "Save to Photos" capability.
- **Magic Link Auth:** Frictionless, passwordless onboarding via Supabase.

## 🛠️ Tech Stack
- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **AI:** [Google Gemma 3](https://ai.google.dev/gemma) via Generative AI SDK
- **Backend/Auth:** [Supabase](https://supabase.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Deployment:** [Netlify](https://www.netlify.com/)

---

## 🛠️ Setup & Deployment

Want to deploy your own version? It takes about 5 minutes.

### 1. Clone & Install
```bash
git clone https://github.com/surendranb/15-minute-chef.git
cd 15-minute-chef
npm install
```

### 2. Environment Variables
Create a `.env.local` file and add the following:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_google_ai_studio_key
```

### 3. Database Schema
Run the migrations found in `/supabase/migrations` to your Supabase project to set up credit tracking and usage logs.

### 4. Deploy to Netlify
Connect your GitHub repo to Netlify. Use `npm run build` as the build command and `.next` as the publish directory. Ensure you add your environment variables in the Netlify dashboard.

---

## 🧠 Design Philosophy: Zero-Retention
This app follows a **"Lens Model"**—it processes data in real-time but doesn't persist user content. 
- **Images** are processed in-memory and never saved.
- **Recipes** exist only in the browser session.
- **Why?** To provide a high-utility tool without the privacy liability or storage costs. 

*Note: You are free to fork this and add persistent recipe history if you wish to build a SaaS around it.*

## 📜 License
MIT License. Feel free to use, modify, and distribute.

---
Built with ❤️ for hungry people everywhere.