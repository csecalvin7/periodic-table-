# Interactive Periodic Table & Chemistry Lab

এই ফোল্ডারটা একটা রেডি-টু-ডিপ্লয় React (Vite) প্রজেক্ট। আপনার Gemini দিয়ে বানানো
কম্পোনেন্টটাই `src/App.jsx` এর ভেতরে বসানো আছে।

## সবচেয়ে সহজ উপায় — Vercel দিয়ে (ফ্রি)

1. এই পুরো ফোল্ডারটা একটা নতুন GitHub repository তে push করুন।
2. https://vercel.com এ গিয়ে GitHub দিয়ে sign in করুন।
3. "Add New Project" → আপনার repo সিলেক্ট করুন → Vercel নিজেই বুঝে নেবে এটা Vite প্রজেক্ট।
4. "Deploy" চাপুন — ২ মিনিটের মধ্যে একটা লাইভ লিংক (যেমন `yourapp.vercel.app`) পেয়ে যাবেন।

Netlify তেও একই প্রসেস (netlify.com → "Import from GitHub")।

## লোকালি চালিয়ে দেখতে চাইলে

```bash
npm install
npm run dev
```

## Build করে static ফাইল বানাতে চাইলে (নিজের সার্ভারে আপলোড করার জন্য)

```bash
npm install
npm run build
```

এতে `dist/` ফোল্ডারে static HTML/CSS/JS ফাইল তৈরি হবে — সেটা যেকোনো hosting
(Netlify Drop, cPanel, GitHub Pages ইত্যাদি) এ আপলোড করলেই চলবে।

## নোট

- এই প্রজেক্টে `npm install` করা হয়নি (dependency install করা হয়নি) — GitHub এ push
  করার পর Vercel/Netlify নিজেরাই install ও build করে নেবে, তাই কিছু আলাদা করে করা লাগবে না।
